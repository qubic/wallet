# qubic.org - Wallet

A simple wallet for the QUBIC Network. Find more about QUBIC on https://doc.qubic.world/ or visit us on https://qubic.org/.
To join the QUBIC Community on discord use this link http://discord.gg/2vDMR8m.

## Local dev
To dev it locally use this:

```bash
yarn install

# if you want to use local express proxy for api requests, run in one terminal:
yarn run start-api-proxy

# start the app
yarn run start

# Build the wallet itself
yarn build:wallet
```

## Shutdown page
The web wallet was retired on 31 December 2026. `yarn build`, which the deploy workflows run, no longer builds the wallet. It builds the static page in `shutdown/` that replaced it on wallet.qubic.org, together with a service worker that removes the cached wallet from returning users' browsers. Accounts saved in the browser are left untouched.

## License
As we use some parts from the 451 Package to our Wallet also apply the Anti-Military License. See https://github.com/computor-tools/qubic-crypto
Further our Wallet Code is protected by the AGPL-3.0 License. You may use our Source-Code for what you need to do business.

## Installation
The online version on https://wallet.qubic.org has been retired. Use the [desktop wallet](https://github.com/qubic/Qubic.NET.Wallet), the mobile app for [iOS](https://apps.apple.com/us/app/qubic-wallet/id6502265811) or [Android](https://play.google.com/store/apps/details?id=org.qubic.wallet), or the [Chrome extension](https://chromewebstore.google.com/detail/qubic-wallet/faikgnccfganegkhioimnccfjikbeldn).

## Limited Support
We cannot support you in any case. You are welcome to provide updates, bugfixes or other code changes by pull requests.
