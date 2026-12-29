// Builds the page that replaced the web wallet on wallet.qubic.org.
// It writes to the same folder as the Angular build, so the deploy workflows
// publish it unchanged. Use `yarn build:wallet` to build the wallet itself.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'dist/qubic-wallet');

const files = [
  ['shutdown/index.html', 'index.html'],
  ['shutdown/ngsw-worker.js', 'ngsw-worker.js'],
  // The mobile wallet loads its WalletConnect icon from /assets/logos.
  ['src/assets/logos', 'assets/logos'],
  ['src/assets/img/favicon', 'assets/img/favicon'],
];

fs.rmSync(out, { recursive: true, force: true });
for (const [from, to] of files) {
  fs.cpSync(path.join(root, from), path.join(out, to), { recursive: true });
}

console.log(`Shutdown page built in ${path.relative(root, out)}`);
