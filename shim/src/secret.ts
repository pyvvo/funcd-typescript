// context.secret — the keys and values of a function's bound Secrets, read from funcd over the worker-node local API
// on every call (funcd ADR-0249), checked by funcd, with no cache. No secret sits in the worker's environment. A call
// that names no Secret reads the config Secrets; one that names a Secret reads that one, config or Store, and only a
// Store takes a write (funcd ADR-0379).
import { type Resp, send } from './socket.ts';

/** A function's bound Secrets, read at each call. A config Secret holds what a person wrote; a Secret of type Store
 *  holds the keys that functions write. A key that does not exist reads as undefined, and every other failure throws. */
export interface SecretClient {
  /** The key's value among the bound config Secrets, or undefined when none of them holds it or the key starts with
   *  FUNCD_. When two Secrets hold the key, the later one in spec.bindings.secret wins. A key of a Store is read
   *  only by naming the Store. Fails with the HTTP status 403 when a bound Secret does not exist, or when a Policy
   *  forbids the function to read one. */
  get(key: string): Promise<string | undefined>;
  /** The value of `key` in the bound Secret `binding`, or undefined when that Secret holds no such key. Fails with the
   *  HTTP status 403 when the function does not bind the Secret or may not read it, or when the Secret does not exist,
   *  and 503 when a Store is not Ready, with its reason. */
  get(binding: string, key: string): Promise<string | undefined>;
  /** The keys that the bound config Secrets hold, sorted, except a key that starts with FUNCD_. Fails with the HTTP
   *  status 403 when a bound Secret does not exist, or when a Policy forbids the function to read one. */
  list(): Promise<string[]>;
  /** The keys of the bound Secret `binding` that start with `prefix`, sorted; every key when prefix is left out. Fails
   *  as a get that names the Secret. */
  list(binding: string, prefix?: string): Promise<string[]>;
  /** Writes key in the Store `binding`, which the function binds and may write: its owner, or a principal a writer role
   *  names. Every function that binds the Store reads the value at its next read. Fails with the HTTP status 403 when
   *  the function does not bind the Secret or may not write it, when the Secret does not exist, or when it is a config
   *  Secret, which only a person changes; 400 when the value is not text; 413 when the key or the value passes the
   *  Store's limits, 507 when the Store passes its quota, and 503 when the Store is not Ready. */
  put(binding: string, key: string, value: string): Promise<void>;
  /** Removes key from the Store `binding`, which the function binds and may write, as for put; a key that the Store does
   *  not hold is no error. Fails with the HTTP statuses 403 and 503 as put does. */
  del(binding: string, key: string): Promise<void>;
}

const fail = (verb: string, r: Resp) =>
  new Error(`context.secret.${verb} failed: ${r.status} ${r.body.toString('utf8')}`);
const json = (verb: string, r: Resp) => {
  try {
    return JSON.parse(r.body.toString('utf8'));
  } catch (err) {
    throw new Error(`context.secret.${verb} failed: ${r.status} reply is not JSON: ${(err as Error).message}`, {
      cause: err,
    });
  }
};

const enc = encodeURIComponent;
const keyPath = (binding: string, key: string) => `/secret/${enc(binding)}/${enc(key)}`;
const written = (r: Resp) => r.status >= 200 && r.status < 300;

/** text refuses an argument that is no string, such as an id that is undefined: without it a call that names a Secret
 *  would read another key, or one called "undefined". */
const text = (verb: string, what: string, v: unknown): string => {
  if (typeof v !== 'string') throw new TypeError(`context.secret.${verb}: ${what} must be a string, got ${typeof v}`);
  return v;
};

/** Build the context.secret client. In a pool, `member` names the calling function on every request (funcd checks it
 *  against the pool's members); the solo shim passes none. */
export function makeSecret(member?: string): SecretClient {
  return {
    async get(...args: [string] | [string, string]) {
      const named = args.length > 1;
      const first = text('get', named ? 'the binding' : 'the key', args[0]);
      const path = named ? keyPath(first, text('get', 'the key', args[1])) : `/secret/${enc(first)}`;
      const r = await send('context.secret', 'GET', path, undefined, member);
      if (r.status === 404) return undefined;
      if (r.status !== 200) throw fail('get', r);
      return (json('get', r) as { value: string }).value;
    },
    async list(...args: [] | [string, string?]) {
      const path =
        args.length > 0
          ? `/secret?binding=${enc(text('list', 'the binding', args[0]))}&prefix=${enc(args[1] ?? '')}`
          : '/secret';
      const r = await send('context.secret', 'GET', path, undefined, member);
      if (r.status !== 200) throw fail('list', r);
      return (json('list', r) as { keys: string[] }).keys;
    },
    async put(binding, key, value) {
      const path = keyPath(text('put', 'the binding', binding), text('put', 'the key', key));
      const body = Buffer.from(JSON.stringify({ value: text('put', 'the value', value) }), 'utf8');
      const r = await send('context.secret', 'PUT', path, body, member, 'application/json');
      if (!written(r)) throw fail('put', r);
    },
    async del(binding, key) {
      const path = keyPath(text('del', 'the binding', binding), text('del', 'the key', key));
      const r = await send('context.secret', 'DELETE', path, undefined, member);
      if (!written(r)) throw fail('del', r);
    },
  };
}
