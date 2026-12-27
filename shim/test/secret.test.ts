// Scenario tests for context.secret on funcd's local API (funcd ADR-0249, ADR-0327, ADR-0379): its reads and writes,
// over a fake funcd that binds Secret api-keys (STRIPE_KEY sk, MODE prod) and ConfigMap app-settings (MODE dev, so
// funcd lists no MODE in FUNCD_CONFIG_KEYS), or the Store connections.
import assert from 'node:assert/strict';
import { type TestContext, test } from 'node:test';

import { makeConfig } from '../src/config.ts';
import { makeSecret } from '../src/secret.ts';
import { type Answer, type FakeAPI, fakeDependencies } from './localapi.ts';

/** secretAPI answers the secret routes from values, as funcd's Facade does, or every call with denied when it is set. */
function secretAPI(t: TestContext, values: Record<string, string>, denied?: Answer): Promise<FakeAPI> {
  return fakeDependencies(t, (_member, url) => {
    if (denied) return denied;
    if (url === '/secret') return { status: 200, body: JSON.stringify({ keys: Object.keys(values).sort() }) };
    const key = decodeURIComponent(url.replace(/^\/secret\//, ''));
    if (!(key in values)) return { status: 404, body: '{"title":"Not Found"}' };
    return { status: 200, body: JSON.stringify({ value: values[key] }) };
  });
}

test('scenario secret-read-from-funcd: get returns a bound value and list the sorted keys, read on every call', async (t) => {
  const values = { STRIPE_KEY: 'sk', MODE: 'prod' };
  const api = await secretAPI(t, values);
  const secret = makeSecret();
  assert.equal(await secret.get('STRIPE_KEY'), 'sk');
  assert.deepEqual(await secret.list(), ['MODE', 'STRIPE_KEY']);
  values.STRIPE_KEY = 'sk2';
  assert.equal(await secret.get('STRIPE_KEY'), 'sk2', 'no cache: the next read sees the change');
  assert.deepEqual(api.calls, ['GET /secret/STRIPE_KEY -', 'GET /secret -', 'GET /secret/STRIPE_KEY -']);
});

test('scenario secret-unbound: a key no bound Secret holds reads as undefined', async (t) => {
  await secretAPI(t, { STRIPE_KEY: 'sk' });
  assert.equal(await makeSecret().get('NOPE'), undefined);
});

test('scenario secret-shadows-config: a key a bound Secret holds reads only through secret', async (t) => {
  await secretAPI(t, { MODE: 'prod' });
  assert.equal(await makeSecret().get('MODE'), 'prod');
  assert.equal(makeConfig({ FUNCD_CONFIG_KEYS: 'LOG_LEVEL', LOG_LEVEL: 'debug' }).get('MODE'), undefined);
});

test('a failed check rejects, naming the call and its status', async (t) => {
  await secretAPI(t, {}, { status: 403, body: '{"title":"Forbidden"}' });
  await assert.rejects(makeSecret().get('STRIPE_KEY'), /context\.secret\.get failed: 403/);
  await assert.rejects(makeSecret().list(), /context\.secret\.list failed: 403/);
});

test('a pool member names itself on every read, and a key is path-encoded', async (t) => {
  const api = await secretAPI(t, { 'a/b': 'v' });
  assert.equal(await makeSecret('member-a').get('a/b'), 'v');
  assert.deepEqual(api.calls, ['GET /secret/a%2Fb member-a']);
});

test('scenario secret-owner-writes: put sends the value of one key of a named Secret, and del removes it', async (t) => {
  const api = await fakeDependencies(t, (_member, _url, method) => ({
    status: method === 'GET' ? 200 : 204,
    body: '',
  }));
  const secret = makeSecret('member-a');
  await secret.put('oauth', 'TOKEN', 't2');
  await secret.del('oauth', 'TOKEN');
  await secret.put('o/auth', 'A/B', 'v');
  assert.deepEqual(api.calls, [
    'PUT /secret/oauth/TOKEN member-a',
    'DELETE /secret/oauth/TOKEN member-a',
    'PUT /secret/o%2Fauth/A%2FB member-a',
  ]);
  assert.deepEqual(api.bodies, ['{"value":"t2"}', '', '{"value":"v"}']);
});

test('a refused write rejects, naming the call and its status', async (t) => {
  await fakeDependencies(t, () => ({ status: 403, body: '{"title":"Forbidden"}' }));
  await assert.rejects(makeSecret().put('oauth', 'TOKEN', 't2'), /context\.secret\.put failed: 403/);
  await assert.rejects(makeSecret().del('oauth', 'TOKEN'), /context\.secret\.del failed: 403/);
});

/** storeAPI answers the routes that name the Store connections from entries, as funcd's Facade does. */
function storeAPI(t: TestContext, entries: Record<string, string>): Promise<FakeAPI> {
  return fakeDependencies(t, (_member, url) => {
    const { pathname, searchParams } = new URL(url, 'http://funcd');
    if (pathname === '/secret') {
      const names = Object.keys(entries).filter((n) => n.startsWith(searchParams.get('prefix') ?? ''));
      return { status: 200, body: JSON.stringify({ keys: names.sort() }) };
    }
    const name = decodeURIComponent(pathname.replace(/^\/secret\/connections\//, ''));
    if (!(name in entries)) return { status: 404, body: '{"title":"Not Found"}' };
    return { status: 200, body: JSON.stringify({ value: entries[name] }) };
  });
}

test('scenario store-entry-round-trip: get and list name the Store, and a key with a slash is one key', async (t) => {
  const api = await storeAPI(t, { 'lea/drive/s42': 't1', 'lea/mail/s7': 't2', 'max/drive/s1': 't3' });
  const secret = makeSecret('member-a');
  assert.equal(await secret.get('connections', 'lea/drive/s42'), 't1');
  assert.deepEqual(await secret.list('connections', 'lea/'), ['lea/drive/s42', 'lea/mail/s7']);
  assert.deepEqual(await secret.list('connections'), ['lea/drive/s42', 'lea/mail/s7', 'max/drive/s1']);
  assert.deepEqual(api.calls, [
    'GET /secret/connections/lea%2Fdrive%2Fs42 member-a',
    'GET /secret?binding=connections&prefix=lea%2F member-a',
    'GET /secret?binding=connections&prefix= member-a',
  ]);
});

test('scenario missing-is-not-failed: only a key that does not exist reads as undefined', async (t) => {
  await storeAPI(t, {});
  assert.equal(await makeSecret().get('connections', 'lea/drive/s42'), undefined);
  assert.deepEqual(await makeSecret().list('connections', 'lea/'), []);
});

for (const status of [403, 503]) {
  test(`scenario missing-is-not-failed: a ${status} on a named Secret rejects, for a read as for a write`, async (t) => {
    await fakeDependencies(t, () => ({ status, body: '{"detail":"EncryptionKeyMissing"}' }));
    const secret = makeSecret();
    const failed = (verb: string) => new RegExp(`context\\.secret\\.${verb} failed: ${status} .*EncryptionKeyMissing`);
    await assert.rejects(secret.get('connections', 'a'), failed('get'));
    await assert.rejects(secret.list('connections', 'a'), failed('list'));
    await assert.rejects(secret.put('connections', 'a', 'v'), failed('put'));
    await assert.rejects(secret.del('connections', 'a'), failed('del'));
  });
}

test('an argument that is no string throws before any request, so an undefined id reads no other key', async (t) => {
  const api = await storeAPI(t, { undefined: 'wrong' });
  const secret = makeSecret();
  const missing = undefined as unknown as string;
  await assert.rejects(
    secret.get('connections', missing),
    /context\.secret\.get: the key must be a string, got undefined/,
  );
  await assert.rejects(secret.get(missing), /context\.secret\.get: the key must be a string/);
  await assert.rejects(secret.list(missing), /context\.secret\.list: the binding must be a string/);
  await assert.rejects(secret.put('connections', missing, 'v'), /context\.secret\.put: the key must be a string/);
  await assert.rejects(secret.put('connections', 'a', missing), /context\.secret\.put: the value must be a string/);
  await assert.rejects(secret.del('connections', missing), /context\.secret\.del: the key must be a string/);
  assert.deepEqual(api.calls, []);
});
