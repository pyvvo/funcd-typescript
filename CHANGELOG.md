# Changelog

## [0.38.0](https://github.com/pyvvo/funcd-typescript/compare/v0.37.0...v0.38.0) (2026-12-27)


### Features

* **shim:** context.secret reads one named Secret, and secret-writer writes a Store ([#130](https://github.com/pyvvo/funcd-typescript/issues/130)) ([96286c1](https://github.com/pyvvo/funcd-typescript/commit/96286c1842891d6c308befec8f97777af08e51b2))

## [0.37.0](https://github.com/pyvvo/funcd-typescript/compare/v0.36.0...v0.37.0) (2026-11-27)


### Features

* **shim:** a Function that serves HTTP takes WebSocket connections (funcd ADR-0360) ([#126](https://github.com/pyvvo/funcd-typescript/issues/126)) ([4315766](https://github.com/pyvvo/funcd-typescript/commit/4315766b743da2c90ccaf0c524a0626738a526b3))

## [0.36.0](https://github.com/pyvvo/funcd-typescript/compare/v0.35.0...v0.36.0) (2026-11-24)


### Features

* **shim:** a worker in a container reaches the local API at FUNCD_INVOKE_URL with its token, and FUNCD_LOG_STDOUT prints its records ([#124](https://github.com/pyvvo/funcd-typescript/issues/124)) ([8b314fb](https://github.com/pyvvo/funcd-typescript/commit/8b314fbc0ef43c05746379806869eba23e96fa94))

## [0.35.0](https://github.com/pyvvo/funcd-typescript/compare/v0.34.0...v0.35.0) (2026-11-24)


### Features

* **shim:** a Job's preview call, ctx.approval and ctx.job (funcd ADR-0348, ADR-0349) ([#122](https://github.com/pyvvo/funcd-typescript/issues/122)) ([0400f0d](https://github.com/pyvvo/funcd-typescript/commit/0400f0d8ad85faf8bba787817d616214535bac24))

## [0.34.0](https://github.com/pyvvo/funcd-typescript/compare/v0.33.0...v0.34.0) (2026-11-24)


### Features

* **examples:** job-report, a Job whose runs each report on one month (funcd ADR-0347) ([#120](https://github.com/pyvvo/funcd-typescript/issues/120)) ([ce25001](https://github.com/pyvvo/funcd-typescript/commit/ce25001122931641b4de76de31719188807cfd04))

## [0.33.0](https://github.com/pyvvo/funcd-typescript/compare/v0.32.0...v0.33.0) (2026-11-23)


### ⚠ BREAKING CHANGES

* **examples:** every owner names its kind (funcd ADR-0351) ([#117](https://github.com/pyvvo/funcd-typescript/issues/117))

### Features

* **examples:** every owner names its kind (funcd ADR-0351) ([#117](https://github.com/pyvvo/funcd-typescript/issues/117)) ([2c1ccff](https://github.com/pyvvo/funcd-typescript/commit/2c1ccff347c1c84f8f3e1f8537ef48b06ca966f0))

## [0.32.0](https://github.com/pyvvo/funcd-typescript/compare/v0.31.0...v0.32.0) (2026-11-23)


### Features

* **shim:** a Job's handler gets its run in context.run (funcd ADR-0347) ([#115](https://github.com/pyvvo/funcd-typescript/issues/115)) ([a34611a](https://github.com/pyvvo/funcd-typescript/commit/a34611afff00264169231b9953be95b2428d8043))

## [0.31.0](https://github.com/pyvvo/funcd-typescript/compare/v0.30.0...v0.31.0) (2026-11-22)


### Features

* **shim:** context.addon.fetch calls a bound add-on object's engine through funcd (funcd ADR-0338) ([#113](https://github.com/pyvvo/funcd-typescript/issues/113)) ([52b6c8c](https://github.com/pyvvo/funcd-typescript/commit/52b6c8c39683ff5bb595358aa8552e589a3b3acd))

## [0.30.0](https://github.com/pyvvo/funcd-typescript/compare/v0.29.0...v0.30.0) (2026-11-19)


### Features

* **shim:** context.principal says who signed in, and an http app receives the principal headers (funcd ADR-0335) ([#111](https://github.com/pyvvo/funcd-typescript/issues/111)) ([a44e494](https://github.com/pyvvo/funcd-typescript/commit/a44e4941a1f09d3ba98bda4cdf818d44b5f170fa))

## [0.29.0](https://github.com/pyvvo/funcd-typescript/compare/v0.28.0...v0.29.0) (2026-11-14)


### Features

* **shim:** api.json describes every ctx client and its methods for funcd's guide, with no ADR numbers ([3c56681](https://github.com/pyvvo/funcd-typescript/commit/3c56681262ab85a1ecd5e198bab98a6095bab08a))

## [0.28.0](https://github.com/pyvvo/funcd-typescript/compare/v0.27.0...v0.28.0) (2026-11-13)


### Features

* **shim:** context.secret.put and del write one key of a bound Secret ([#108](https://github.com/pyvvo/funcd-typescript/issues/108)) ([edef317](https://github.com/pyvvo/funcd-typescript/commit/edef3176ea53ec93e495788fd5dbeb98b927019b))

## [0.27.0](https://github.com/pyvvo/funcd-typescript/compare/v0.26.0...v0.27.0) (2026-11-13)


### Features

* **shim:** api.json describes each ctx client's methods for funcd's guide ([#105](https://github.com/pyvvo/funcd-typescript/issues/105)) ([eb8329e](https://github.com/pyvvo/funcd-typescript/commit/eb8329e79c67cefb3f82c5e84eef33623b4771fd))

## [0.26.0](https://github.com/pyvvo/funcd-typescript/compare/v0.25.0...v0.26.0) (2026-11-12)


### Features

* **examples:** the KV examples mark the regions that funcd's guide includes ([#103](https://github.com/pyvvo/funcd-typescript/issues/103)) ([4e35953](https://github.com/pyvvo/funcd-typescript/commit/4e3595303c5da12e517f415d7029ccbf3a709816))

## [0.25.0](https://github.com/pyvvo/funcd-typescript/compare/v0.24.0...v0.25.0) (2026-11-09)


### Features

* **shim:** context.kv writes that hold only while a condition holds, and keys that expire ([#101](https://github.com/pyvvo/funcd-typescript/issues/101)) ([256b588](https://github.com/pyvvo/funcd-typescript/commit/256b5880743b8d4124c72a6937fa0e79514e8238))

## [0.24.0](https://github.com/pyvvo/funcd-typescript/compare/v0.23.0...v0.24.0) (2026-10-30)


### ⚠ BREAKING CHANGES

* **shim:** the shim checks no contract, since funcd checks every call (funcd ADR-0303) ([#96](https://github.com/pyvvo/funcd-typescript/issues/96))

### Features

* **shim:** the shim checks no contract, since funcd checks every call (funcd ADR-0303) ([#96](https://github.com/pyvvo/funcd-typescript/issues/96)) ([51d376a](https://github.com/pyvvo/funcd-typescript/commit/51d376a68debdfb1edaa0004e4dee0c535d1d72b))

## [0.23.0](https://github.com/pyvvo/funcd-typescript/compare/v0.22.0...v0.23.0) (2026-10-27)


### ⚠ BREAKING CHANGES

* **examples:** per-item caps move into a store's quota block (funcd ADR-0292) ([#94](https://github.com/pyvvo/funcd-typescript/issues/94))

### Features

* **examples:** per-item caps move into a store's quota block (funcd ADR-0292) ([#94](https://github.com/pyvvo/funcd-typescript/issues/94)) ([b9b2167](https://github.com/pyvvo/funcd-typescript/commit/b9b2167741ed4c7d5261a9bfe2d7897d06414c81))

## [0.22.0](https://github.com/pyvvo/funcd-typescript/compare/v0.21.0...v0.22.0) (2026-10-24)


### ⚠ BREAKING CHANGES

* **examples:** a Bucket prefix's owner names its kind (funcd ADR-0275) ([#92](https://github.com/pyvvo/funcd-typescript/issues/92))

### Features

* **examples:** a Bucket prefix's owner names its kind (funcd ADR-0275) ([#92](https://github.com/pyvvo/funcd-typescript/issues/92)) ([a67eb62](https://github.com/pyvvo/funcd-typescript/commit/a67eb628d4e696d9811b1bf208bd8ebc87985d28))

## [0.21.0](https://github.com/pyvvo/funcd-typescript/compare/v0.20.0...v0.21.0) (2026-10-22)


### ⚠ BREAKING CHANGES

* **shim:** ctx.lake replaces ctx.catalog (funcd ADR-0261) ([#90](https://github.com/pyvvo/funcd-typescript/issues/90))

### Features

* **shim:** ctx.lake replaces ctx.catalog (funcd ADR-0261) ([#90](https://github.com/pyvvo/funcd-typescript/issues/90)) ([63b0b61](https://github.com/pyvvo/funcd-typescript/commit/63b0b61fa7a994ea70553bad2d3f6e0bbb3943fb))

## [0.20.0](https://github.com/pyvvo/funcd-typescript/compare/v0.19.2...v0.20.0) (2026-10-21)


### Features

* **drizzle:** ship @funcd-dev/drizzle, Drizzle over context.sql (funcd ADR-0258) ([#88](https://github.com/pyvvo/funcd-typescript/issues/88)) ([11378f5](https://github.com/pyvvo/funcd-typescript/commit/11378f5cdb7003be3c0f67df9a2970f8f9969841))

## [0.19.2](https://github.com/pyvvo/funcd-typescript/compare/v0.19.1...v0.19.2) (2026-10-19)


### Bug Fixes

* **examples:** notes-migrate bundles its migrations again (funcd ADR-0247) ([#86](https://github.com/pyvvo/funcd-typescript/issues/86)) ([d007798](https://github.com/pyvvo/funcd-typescript/commit/d0077988fb8e18b5fe157101517500e68f11cd03))

## [0.19.1](https://github.com/pyvvo/funcd-typescript/compare/v0.19.0...v0.19.1) (2026-10-19)


### Bug Fixes

* **examples:** env-echo reads its Secret through ctx.secret (funcd ADR-0249) ([#84](https://github.com/pyvvo/funcd-typescript/issues/84)) ([1633541](https://github.com/pyvvo/funcd-typescript/commit/1633541dbbd5110c03ed60e59554b4c69edd7b15))

## [0.19.0](https://github.com/pyvvo/funcd-typescript/compare/v0.18.0...v0.19.0) (2026-10-19)


### ⚠ BREAKING CHANGES

* contract files in place of funcdctl.yaml (funcd ADR-0247) ([#79](https://github.com/pyvvo/funcd-typescript/issues/79))
* **shim:** context.secret reads each secret from funcd's local API (funcd ADR-0249) ([#81](https://github.com/pyvvo/funcd-typescript/issues/81))

### Features

* contract files in place of funcdctl.yaml (funcd ADR-0247) ([#79](https://github.com/pyvvo/funcd-typescript/issues/79)) ([d61c85f](https://github.com/pyvvo/funcd-typescript/commit/d61c85f2f586793385162f1db0d8510067e3df96))
* **shim:** context.secret reads each secret from funcd's local API (funcd ADR-0249) ([#81](https://github.com/pyvvo/funcd-typescript/issues/81)) ([0531b01](https://github.com/pyvvo/funcd-typescript/commit/0531b01c113c36c0d439d40c87bf6ce2abc8369a))

## [0.18.0](https://github.com/pyvvo/funcd-typescript/compare/v0.17.0...v0.18.0) (2026-10-19)


### ⚠ BREAKING CHANGES

* bindings under spec.bindings and stores at the root (funcd ADR-0246, ADR-0248) ([#80](https://github.com/pyvvo/funcd-typescript/issues/80))

### Features

* bindings under spec.bindings and stores at the root (funcd ADR-0246, ADR-0248) ([#80](https://github.com/pyvvo/funcd-typescript/issues/80)) ([ea76b04](https://github.com/pyvvo/funcd-typescript/commit/ea76b04096baa311804b0250fc914d865f907b7a))

## [0.17.0](https://github.com/pyvvo/funcd-typescript/compare/v0.16.0...v0.17.0) (2026-10-19)


### Features

* **shim:** context.config, context.secret and context.catalog (funcd ADR-0245) ([#77](https://github.com/pyvvo/funcd-typescript/issues/77)) ([3204a85](https://github.com/pyvvo/funcd-typescript/commit/3204a8513d60ebd6d1d17cdbda4002bf99746d98))

## [0.16.0](https://github.com/pyvvo/funcd-typescript/compare/v0.15.0...v0.16.0) (2026-10-18)


### Features

* **vite-plugin:** deliver each rebuilt function to outDir under vite build --watch ([#75](https://github.com/pyvvo/funcd-typescript/issues/75)) ([15a959f](https://github.com/pyvvo/funcd-typescript/commit/15a959f379334e821376af39c29aa442d3815dc1))

## [0.15.0](https://github.com/pyvvo/funcd-typescript/compare/v0.14.0...v0.15.0) (2026-10-17)


### Features

* **shim:** Functions that serve HTTP with http(app) and context.fetch (funcd ADR-0243) ([#71](https://github.com/pyvvo/funcd-typescript/issues/71)) ([a8ce265](https://github.com/pyvvo/funcd-typescript/commit/a8ce2651e981ac63376f98f25c08d7baef6c84f2))

## [0.14.0](https://github.com/pyvvo/funcd-typescript/compare/v0.13.0...v0.14.0) (2026-10-17)


### ⚠ BREAKING CHANGES

* **examples:** auth.mode open in place of public in the s3-roundtrip Sites (funcd ADR-0241) ([#69](https://github.com/pyvvo/funcd-typescript/issues/69))

### Features

* **examples:** auth.mode open in place of public in the s3-roundtrip Sites (funcd ADR-0241) ([#69](https://github.com/pyvvo/funcd-typescript/issues/69)) ([2f88c1b](https://github.com/pyvvo/funcd-typescript/commit/2f88c1b3a242608c1a2846e7d1a53e23f65c9188))

## [0.13.0](https://github.com/pyvvo/funcd-typescript/compare/v0.12.0...v0.13.0) (2026-10-12)


### Features

* **examples:** sql-notes and sql-search, SQL databases from TypeScript (funcd FEAT-0011) ([#67](https://github.com/pyvvo/funcd-typescript/issues/67)) ([87e955b](https://github.com/pyvvo/funcd-typescript/commit/87e955b1d30dde701713e235ac42ff8eb1ab6c88))

## [0.12.0](https://github.com/pyvvo/funcd-typescript/compare/v0.11.0...v0.12.0) (2026-10-12)


### Features

* **shim:** context.sql, SQL over the local API (funcd ADR-0233) ([#65](https://github.com/pyvvo/funcd-typescript/issues/65)) ([2d0efca](https://github.com/pyvvo/funcd-typescript/commit/2d0efca4094de3a6fcfbe7e4fcaeb52673c463be))

## [0.11.0](https://github.com/pyvvo/funcd-typescript/compare/v0.10.0...v0.11.0) (2026-10-11)


### Features

* **shim:** the handler reads its deadline and a blocked pool worker is ended (funcd ADR-0226) ([#60](https://github.com/pyvvo/funcd-typescript/issues/60)) ([a756305](https://github.com/pyvvo/funcd-typescript/commit/a7563052c8b165966ac20d2972748c5f3d9b039f))

## [0.10.0](https://github.com/pyvvo/funcd-typescript/compare/v0.9.0...v0.10.0) (2026-10-10)


### Features

* **shim:** readiness checks the function's declared dependencies (funcd ADR-0215) ([#58](https://github.com/pyvvo/funcd-typescript/issues/58)) ([ee59a10](https://github.com/pyvvo/funcd-typescript/commit/ee59a102930f135068ad1c41271c7b817b759d2e))

## [0.9.0](https://github.com/pyvvo/funcd-typescript/compare/v0.8.2...v0.9.0) (2026-10-07)


### ⚠ BREAKING CHANGES

* **shim:** send an empty presign expiry so the server refuses it ([#55](https://github.com/pyvvo/funcd-typescript/issues/55))

### Features

* **shim:** send an empty presign expiry so the server refuses it ([#55](https://github.com/pyvvo/funcd-typescript/issues/55)) ([088b29e](https://github.com/pyvvo/funcd-typescript/commit/088b29e7905aec3b585841a8093f46c6de162b22))

## [0.8.2](https://github.com/pyvvo/funcd-typescript/compare/v0.8.1...v0.8.2) (2026-10-07)


### Bug Fixes

* **examples:** write the timer interval as a duration string ([#53](https://github.com/pyvvo/funcd-typescript/issues/53)) ([e3683e4](https://github.com/pyvvo/funcd-typescript/commit/e3683e48325855b28b68072dcf5980d7672e5d5b))

## [0.8.1](https://github.com/pyvvo/funcd-typescript/compare/v0.8.0...v0.8.1) (2026-10-05)


### Bug Fixes

* **examples:** accept big in the log-burst input contract ([#50](https://github.com/pyvvo/funcd-typescript/issues/50)) ([86d5434](https://github.com/pyvvo/funcd-typescript/commit/86d54342cbbbf1bb18b9d9a40539b292a3da2f99))

## [0.8.0](https://github.com/pyvvo/funcd-typescript/compare/v0.7.0...v0.8.0) (2026-10-05)


### Features

* **shim:** bound each log record and write the listening line to stdout ([#47](https://github.com/pyvvo/funcd-typescript/issues/47)) ([750942a](https://github.com/pyvvo/funcd-typescript/commit/750942a82ee6754256086c79fead038511b8d349))
* **shim:** send traceparent and emit a CLIENT span from context.invoke ([#49](https://github.com/pyvvo/funcd-typescript/issues/49)) ([13125c5](https://github.com/pyvvo/funcd-typescript/commit/13125c5da680f996135927745d10f958cd8a32af))

## [0.7.0](https://github.com/pyvvo/funcd-typescript/compare/v0.6.0...v0.7.0) (2026-10-05)


### Features

* **shim:** load pool members on their own and name the member on every channel ([#45](https://github.com/pyvvo/funcd-typescript/issues/45)) ([4f16ad3](https://github.com/pyvvo/funcd-typescript/commit/4f16ad3508a37f7681c632f52af427e906280462))

## [0.6.0](https://github.com/pyvvo/funcd-typescript/compare/v0.5.0...v0.6.0) (2026-10-05)


### Features

* **examples:** add the fn-to-fn fan-out demo of the nested in-flight cap ([#43](https://github.com/pyvvo/funcd-typescript/issues/43)) ([e1fdae6](https://github.com/pyvvo/funcd-typescript/commit/e1fdae65bfd805c49d977f9b7338ef622fd5c5d6))

## [0.5.0](https://github.com/pyvvo/funcd-typescript/compare/v0.4.4...v0.5.0) (2026-10-05)


### Features

* **shim:** pooled Node calls follow funcd's X-Funcd-Timeout-Ms ([#41](https://github.com/pyvvo/funcd-typescript/issues/41)) ([a77602b](https://github.com/pyvvo/funcd-typescript/commit/a77602bcc035eac8970dd0615ecc08822ebf73a8))


### Bug Fixes

* **shim:** bound the int64 format to the JSON safe-integer range ([#40](https://github.com/pyvvo/funcd-typescript/issues/40)) ([b092436](https://github.com/pyvvo/funcd-typescript/commit/b0924369e2a7a8f4b7c99ef25886f04dbfffc89c))

## [0.4.4](https://github.com/pyvvo/funcd-typescript/compare/v0.4.3...v0.4.4) (2026-10-03)


### Bug Fixes

* **shim:** back off pool worker restarts that fail at boot ([#37](https://github.com/pyvvo/funcd-typescript/issues/37)) ([e499df5](https://github.com/pyvvo/funcd-typescript/commit/e499df534a604154fddc64f874450d90061eb061))

## [0.4.3](https://github.com/pyvvo/funcd-typescript/compare/v0.4.2...v0.4.3) (2026-10-03)


### Bug Fixes

* **shim:** pool restart, call-named errors, log attrs, test temp dirs ([#34](https://github.com/pyvvo/funcd-typescript/issues/34)) ([2ea08d3](https://github.com/pyvvo/funcd-typescript/commit/2ea08d3089a1c09cf2c4f7431cfff471e559e8ee))

## [0.4.2](https://github.com/pyvvo/funcd-typescript/compare/v0.4.1...v0.4.2) (2026-10-03)


### Bug Fixes

* **shim:** harden reply drops, pool faults and log args capture ([#26](https://github.com/pyvvo/funcd-typescript/issues/26)) ([b02d619](https://github.com/pyvvo/funcd-typescript/commit/b02d61906d35424cdbe33be5f68b2bb85ae10cc7))

## [0.4.1](https://github.com/pyvvo/funcd-typescript/compare/v0.4.0...v0.4.1) (2026-10-02)


### Bug Fixes

* **shim:** harden contract checks, logging and invoke handling ([#19](https://github.com/pyvvo/funcd-typescript/issues/19)) ([622be06](https://github.com/pyvvo/funcd-typescript/commit/622be0691a9471acb5f180cae24aa338ca3c9c00))

## [0.4.0](https://github.com/pyvvo/funcd-typescript/compare/v0.3.0...v0.4.0) (2026-10-02)


### Features

* add @funcd-dev/vite-plugin and build the examples with it ([#14](https://github.com/pyvvo/funcd-typescript/issues/14)) ([f2c04dc](https://github.com/pyvvo/funcd-typescript/commit/f2c04dc1a323ae5e4f011384ce13fd8bb13ac221))

## [0.3.0](https://github.com/pyvvo/funcd-typescript/compare/v0.2.0...v0.3.0) (2026-09-27)


### Features

* **shim:** embed and export the pool shim for funcd ([#10](https://github.com/pyvvo/funcd-typescript/issues/10)) ([6a6c68d](https://github.com/pyvvo/funcd-typescript/commit/6a6c68d294c372e3fc7755ff66ea5db8bb632d5f))

## [0.2.0](https://github.com/pyvvo/funcd-typescript/compare/v0.1.0...v0.2.0) (2026-09-27)


### Features

* **shim:** publish @funcd-dev/shim to npm ([#8](https://github.com/pyvvo/funcd-typescript/issues/8)) ([16bc938](https://github.com/pyvvo/funcd-typescript/commit/16bc938849f3e8445f5775966b64489b5d331ebe))
