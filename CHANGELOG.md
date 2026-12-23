## [4.26.3](https://github.com/qubic/wallet/compare/v4.26.2...v4.26.3) (2026-06-24)


### Bug Fixes

* remove dead Qubic Feedback support link ([51727a5](https://github.com/qubic/wallet/commit/51727a5aa7c2d5eccbced7c25ce2ad6c02fb081b))

## [4.27.0](https://github.com/qubic/wallet/compare/v4.26.4...v4.27.0) (2026-12-23)


### Features

* add web wallet deprecation banner ([40a08c7](https://github.com/qubic/wallet/commit/40a08c7eef21ac931b4887a7f2f97db06462a403))
* add web wallet deprecation banner ([f491eaf](https://github.com/qubic/wallet/commit/f491eaf842ac7af1eda0bda84df8430811d15f75))


### Bug Fixes

* align banner vault wording with the rest of the app ([f84624d](https://github.com/qubic/wallet/commit/f84624d721947787370ce4a0a369eafffeedd91e))
* update web wallet end date and add desktop wallet link ([608163d](https://github.com/qubic/wallet/commit/608163d5e0dff04b47a406c9c11d7d01624b27fb))
* update web wallet end date and add desktop wallet link ([406d043](https://github.com/qubic/wallet/commit/406d043ac0eba0f8c8a5d9bd5bafb52423069337))

## [4.26.4](https://github.com/qubic/wallet/compare/v4.26.3...v4.26.4) (2026-10-18)


### Bug Fixes

* updated seedgen ([e2d4aa0](https://github.com/qubic/wallet/commit/e2d4aa08a189b397315919395250392161e38531))
* use cryptographically secure seed generation ([09dd288](https://github.com/qubic/wallet/commit/09dd288c338c7ccfade043e840c53b80e795a916))

## [4.26.2](https://github.com/qubic/wallet/compare/v4.26.1...v4.26.2) (2026-06-17)


### Bug Fixes

* source QEarn current epoch from live tick-info instead of archiver last-processed tick ([70de123](https://github.com/qubic/wallet/commit/70de123ad9f4b111de5cad72080684f210f526b7))

## [4.26.1](https://github.com/qubic/wallet/compare/v4.26.0...v4.26.1) (2026-04-30)


### Bug Fixes

* constrain asset card width and truncate long names ([8293947](https://github.com/qubic/wallet/commit/8293947e5cd347ecf72817cba7420bfbfa12cb59))
* prevent duplicate account names on create and rename ([#251](https://github.com/qubic/wallet/issues/251)) ([3e0a1f7](https://github.com/qubic/wallet/commit/3e0a1f7efd6c21833436a091abc36460bf87adfb))
* support plural TransferSharesManagementRights identifier ([0b6ebdc](https://github.com/qubic/wallet/commit/0b6ebdcc605fe06babd5339e8d442057a253efc6))
* treat null procedure fee as 0 instead of skipping contract ([c11634a](https://github.com/qubic/wallet/commit/c11634ac1eefcc3a18eb443dcbb2f401183ac5f3))
* update invalid identity message ([ecb3f08](https://github.com/qubic/wallet/commit/ecb3f08ef2309b173fc69f1197e8fd7c01730265))

## [4.26.1-rc.1](https://github.com/qubic/wallet/compare/v4.26.0...v4.26.1-rc.1) (2026-04-30)


### Bug Fixes

* constrain asset card width and truncate long names ([8293947](https://github.com/qubic/wallet/commit/8293947e5cd347ecf72817cba7420bfbfa12cb59))
* prevent duplicate account names on create and rename ([#251](https://github.com/qubic/wallet/issues/251)) ([3e0a1f7](https://github.com/qubic/wallet/commit/3e0a1f7efd6c21833436a091abc36460bf87adfb))
* support plural TransferSharesManagementRights identifier ([0b6ebdc](https://github.com/qubic/wallet/commit/0b6ebdcc605fe06babd5339e8d442057a253efc6))
* treat null procedure fee as 0 instead of skipping contract ([c11634a](https://github.com/qubic/wallet/commit/c11634ac1eefcc3a18eb443dcbb2f401183ac5f3))
* update invalid identity message ([ecb3f08](https://github.com/qubic/wallet/commit/ecb3f08ef2309b173fc69f1197e8fd7c01730265))

# [4.26.0](https://github.com/qubic/wallet/compare/v4.25.1...v4.26.0) (2026-04-14)


### Bug Fixes

* add missing transferRights.form.amount translation ([042d4c9](https://github.com/qubic/wallet/commit/042d4c909e74c4fd9d120aa144bc5ba484f8f6fc))
* revoke payload field order, destination filtering, and form state preservation ([c19ec9b](https://github.com/qubic/wallet/commit/c19ec9b42c7ad542fed054d7b7255c348d1a29e3))
* translate revokeOnlyHint for all locales ([b4ea862](https://github.com/qubic/wallet/commit/b4ea862908e1d5b83d67ede3f069a6b77e4407e3))
* use appAmountInput directive for numberOfShares input ([2088060](https://github.com/qubic/wallet/commit/2088060fcd4f4d52f6425cf426679a1b748839e5))


### Features

* add revoke-only hint in transfer rights form ([0febf73](https://github.com/qubic/wallet/commit/0febf73e06bf25ab5b18ec9fb02966b26b8d49c6))
* add sorting to source input field in transfer-rights component ([c51e515](https://github.com/qubic/wallet/commit/c51e515ea04d4c5ce926b104e88f093ba59b5bf8))
* filter transfer share destinations using allowTransferShares flag ([4e0d6e1](https://github.com/qubic/wallet/commit/4e0d6e10ad0761650bc50d07d1ec0c19e5f9ea56))
* support RevokeAssetManagementRights procedure in transfer rights ([54e9f6c](https://github.com/qubic/wallet/commit/54e9f6c57c9d2226f5b156a64c1a24414a5b2fd9))

# [4.26.0-rc.1](https://github.com/qubic/wallet/compare/v4.25.1...v4.26.0-rc.1) (2026-04-14)


### Bug Fixes

* add missing transferRights.form.amount translation ([042d4c9](https://github.com/qubic/wallet/commit/042d4c909e74c4fd9d120aa144bc5ba484f8f6fc))
* revoke payload field order, destination filtering, and form state preservation ([c19ec9b](https://github.com/qubic/wallet/commit/c19ec9b42c7ad542fed054d7b7255c348d1a29e3))
* translate revokeOnlyHint for all locales ([b4ea862](https://github.com/qubic/wallet/commit/b4ea862908e1d5b83d67ede3f069a6b77e4407e3))
* use appAmountInput directive for numberOfShares input ([2088060](https://github.com/qubic/wallet/commit/2088060fcd4f4d52f6425cf426679a1b748839e5))


### Features

* add revoke-only hint in transfer rights form ([0febf73](https://github.com/qubic/wallet/commit/0febf73e06bf25ab5b18ec9fb02966b26b8d49c6))
* add sorting to source input field in transfer-rights component ([c51e515](https://github.com/qubic/wallet/commit/c51e515ea04d4c5ce926b104e88f093ba59b5bf8))
* filter transfer share destinations using allowTransferShares flag ([4e0d6e1](https://github.com/qubic/wallet/commit/4e0d6e10ad0761650bc50d07d1ec0c19e5f9ea56))
* support RevokeAssetManagementRights procedure in transfer rights ([54e9f6c](https://github.com/qubic/wallet/commit/54e9f6c57c9d2226f5b156a64c1a24414a5b2fd9))

## [4.25.1](https://github.com/qubic/wallet/compare/v4.25.0...v4.25.1) (2026-04-03)


### Bug Fixes

* update IPO stats URL to auctions.qubic.tools ([b41d555](https://github.com/qubic/wallet/commit/b41d555b4409a8e961033c9e6f161d2f5b33202e))

# [4.25.0](https://github.com/qubic/wallet/compare/v4.24.0...v4.25.0) (2026-02-05)


### Bug Fixes

* add desktop-only class to slide toggle for table view to hide the button on small screens ([d7d17bc](https://github.com/qubic/wallet/commit/d7d17bcbd556beab202a20d267049f7bf6cca5d6))
* improve assets page action buttons alignment and icon ([bf4780b](https://github.com/qubic/wallet/commit/bf4780bc247c01af493c03eb115e9893ce9f01ca))


### Features

* add max amount button to asset transfer form ([80dfdf3](https://github.com/qubic/wallet/commit/80dfdf38fe0a04c7c89ccfa049bec3decaab4a04))
* add Qubic Feedback card to support page ([9de4a36](https://github.com/qubic/wallet/commit/9de4a36ddd384909c5a0697f340a36c37036af9a))
* add support channels ([#221](https://github.com/qubic/wallet/issues/221)) ([1b465c9](https://github.com/qubic/wallet/commit/1b465c9290ec27f967217d34766d419dd1d6d661))

# [4.25.0-rc.1](https://github.com/qubic/wallet/compare/v4.24.0...v4.25.0-rc.1) (2026-02-05)


### Bug Fixes

* add desktop-only class to slide toggle for table view to hide the button on small screens ([d7d17bc](https://github.com/qubic/wallet/commit/d7d17bcbd556beab202a20d267049f7bf6cca5d6))
* improve assets page action buttons alignment and icon ([bf4780b](https://github.com/qubic/wallet/commit/bf4780bc247c01af493c03eb115e9893ce9f01ca))


### Features

* add max amount button to asset transfer form ([80dfdf3](https://github.com/qubic/wallet/commit/80dfdf38fe0a04c7c89ccfa049bec3decaab4a04))
* add Qubic Feedback card to support page ([9de4a36](https://github.com/qubic/wallet/commit/9de4a36ddd384909c5a0697f340a36c37036af9a))
* add support channels ([#221](https://github.com/qubic/wallet/issues/221)) ([1b465c9](https://github.com/qubic/wallet/commit/1b465c9290ec27f967217d34766d419dd1d6d661))

# [4.24.0](https://github.com/qubic/wallet/compare/v4.23.1...v4.24.0) (2026-01-20)


### Features

* sort managing contracts by number of units in grouped assets ([51c0142](https://github.com/qubic/wallet/commit/51c0142d4c606e959b289b0df146e502a1134dd5))

## [4.23.1](https://github.com/qubic/wallet/compare/v4.23.0...v4.23.1) (2026-01-19)


### Bug Fixes

* **ipo:** improve UI and remove non-functional repeat button ([d7dc61d](https://github.com/qubic/wallet/commit/d7dc61d673d84d3c51478a160521690e23445e9f))
* **ipo:** use correct balance source in getMaxAmount ([6b224ae](https://github.com/qubic/wallet/commit/6b224ae3341a9f4b26e7dbad4fc572dc63505fd9))
* **ipo:** use walletService.getSeeds() for balance check in place-bid ([6cf236b](https://github.com/qubic/wallet/commit/6cf236b374228efe2c6019dd52b1fbda81cd7e3b))

## [4.23.1-rc.2](https://github.com/qubic/wallet/compare/v4.23.1-rc.1...v4.23.1-rc.2) (2026-01-19)


### Bug Fixes

* **ipo:** use correct balance source in getMaxAmount ([6b224ae](https://github.com/qubic/wallet/commit/6b224ae3341a9f4b26e7dbad4fc572dc63505fd9))
* **ipo:** use walletService.getSeeds() for balance check in place-bid ([6cf236b](https://github.com/qubic/wallet/commit/6cf236b374228efe2c6019dd52b1fbda81cd7e3b))

## [4.23.1-rc.1](https://github.com/qubic/wallet/compare/v4.23.0...v4.23.1-rc.1) (2026-01-18)


### Bug Fixes

* **ipo:** improve UI and remove non-functional repeat button ([d7dc61d](https://github.com/qubic/wallet/commit/d7dc61d673d84d3c51478a160521690e23445e9f))

# [4.23.0](https://github.com/qubic/wallet/compare/v4.22.0...v4.23.0) (2026-01-07)


### Bug Fixes

* handle undefined response in dev-proxy error callback ([6902ceb](https://github.com/qubic/wallet/commit/6902ceb931c55eb9bae6f05afadedd02dfc03765))
* prevent deploy workflow from triggering on unmerged PR close ([a69a165](https://github.com/qubic/wallet/commit/a69a16559e46d6be7ed809feb34028ca0448bdfc))
* strip decimals when pasting formatted numbers in amount fields ([fd8b204](https://github.com/qubic/wallet/commit/fd8b2040087b7ca7280dc59db4542c187f9ed25d))
* style delete action in red for visual distinction ([f1dfeb0](https://github.com/qubic/wallet/commit/f1dfeb056fac2d4cd3b76c9a4826e8aea334c96f))
* truncate long account names with ellipsis in dashboard cards ([8c0b3df](https://github.com/qubic/wallet/commit/8c0b3df8b2d7e2da87708510dee4a030eab7d8e2))
* validate decimals in amount fields ([#203](https://github.com/qubic/wallet/issues/203)) ([3ce03b4](https://github.com/qubic/wallet/commit/3ce03b42c6bb1a1b98cefaff6859c9094507de88))


### Features

* Add active IPO count badge to navigation ([#196](https://github.com/qubic/wallet/issues/196)) ([8f7c5c3](https://github.com/qubic/wallet/commit/8f7c5c3b17b36f908a0471cbeb8eb7e7460629d6))
* add context menu and fix responsive dashboard cards ([f14d1dc](https://github.com/qubic/wallet/commit/f14d1dc506b5cb50793a0a192b6f5ed6cb74142b))
* add transaction status icons with unified tx-status component ([#198](https://github.com/qubic/wallet/issues/198)) ([058b689](https://github.com/qubic/wallet/commit/058b68991bf3a42840e6132947febf4ced0c025c))
* display SendMany transaction transfers ([#199](https://github.com/qubic/wallet/issues/199)) ([d1b2eff](https://github.com/qubic/wallet/commit/d1b2eff2f4efb059e62cfff9f890548f4c88320f))
* **reveal-seed:** redesign dialog with QR code and security enhancements ([68b89ad](https://github.com/qubic/wallet/commit/68b89addf34ab18dba1b42e32bc208923a96386a))

# [4.23.0-rc.1](https://github.com/qubic/wallet/compare/v4.22.0...v4.23.0-rc.1) (2026-01-07)


### Bug Fixes

* handle undefined response in dev-proxy error callback ([6902ceb](https://github.com/qubic/wallet/commit/6902ceb931c55eb9bae6f05afadedd02dfc03765))
* prevent deploy workflow from triggering on unmerged PR close ([a69a165](https://github.com/qubic/wallet/commit/a69a16559e46d6be7ed809feb34028ca0448bdfc))
* strip decimals when pasting formatted numbers in amount fields ([fd8b204](https://github.com/qubic/wallet/commit/fd8b2040087b7ca7280dc59db4542c187f9ed25d))
* style delete action in red for visual distinction ([f1dfeb0](https://github.com/qubic/wallet/commit/f1dfeb056fac2d4cd3b76c9a4826e8aea334c96f))
* truncate long account names with ellipsis in dashboard cards ([8c0b3df](https://github.com/qubic/wallet/commit/8c0b3df8b2d7e2da87708510dee4a030eab7d8e2))
* validate decimals in amount fields ([#203](https://github.com/qubic/wallet/issues/203)) ([3ce03b4](https://github.com/qubic/wallet/commit/3ce03b42c6bb1a1b98cefaff6859c9094507de88))


### Features

* Add active IPO count badge to navigation ([#196](https://github.com/qubic/wallet/issues/196)) ([8f7c5c3](https://github.com/qubic/wallet/commit/8f7c5c3b17b36f908a0471cbeb8eb7e7460629d6))
* add context menu and fix responsive dashboard cards ([f14d1dc](https://github.com/qubic/wallet/commit/f14d1dc506b5cb50793a0a192b6f5ed6cb74142b))
* add transaction status icons with unified tx-status component ([#198](https://github.com/qubic/wallet/issues/198)) ([058b689](https://github.com/qubic/wallet/commit/058b68991bf3a42840e6132947febf4ced0c025c))
* display SendMany transaction transfers ([#199](https://github.com/qubic/wallet/issues/199)) ([d1b2eff](https://github.com/qubic/wallet/commit/d1b2eff2f4efb059e62cfff9f890548f4c88320f))
* **reveal-seed:** redesign dialog with QR code and security enhancements ([68b89ad](https://github.com/qubic/wallet/commit/68b89addf34ab18dba1b42e32bc208923a96386a))

# [4.22.0](https://github.com/qubic/wallet/compare/v4.21.0...v4.22.0) (2025-12-08)


### Bug Fixes

* remove reseting number of shares on asset change in transfer rights component ([3d8fef3](https://github.com/qubic/wallet/commit/3d8fef3f4dab68131eab0ccb168f75209c55cf6f))


### Features

* 184 enable release transfer rights for assets ([#185](https://github.com/qubic/wallet/issues/185)) ([103d6b6](https://github.com/qubic/wallet/commit/103d6b65303d19d0933d2edc82792e6d67863e10))
* enable transfer rights enhancement ([#186](https://github.com/qubic/wallet/issues/186)) ([4b68ba5](https://github.com/qubic/wallet/commit/4b68ba594e955f82b0e191bd19bd505ecf70648c))

# [4.22.0-rc.1](https://github.com/qubic/wallet/compare/v4.21.0...v4.22.0-rc.1) (2025-12-08)


### Bug Fixes

* remove reseting number of shares on asset change in transfer rights component ([3d8fef3](https://github.com/qubic/wallet/commit/3d8fef3f4dab68131eab0ccb168f75209c55cf6f))


### Features

* 184 enable release transfer rights for assets ([#185](https://github.com/qubic/wallet/issues/185)) ([103d6b6](https://github.com/qubic/wallet/commit/103d6b65303d19d0933d2edc82792e6d67863e10))
* enable transfer rights enhancement ([#186](https://github.com/qubic/wallet/issues/186)) ([4b68ba5](https://github.com/qubic/wallet/commit/4b68ba594e955f82b0e191bd19bd505ecf70648c))

# [4.21.0](https://github.com/qubic/wallet/compare/v4.20.1...v4.21.0) (2025-11-05)


### Bug Fixes

* add account alias to the trx cell fields ([bcac1e5](https://github.com/qubic/wallet/commit/bcac1e59b3bf3228d4e6800cf98d4a33e2ad3c6f))
* add send button visibility logic and send assets for QX managed only ([#180](https://github.com/qubic/wallet/issues/180)) ([09cc853](https://github.com/qubic/wallet/commit/09cc853edebd3cefe68217f7f09fb831c42b1819))
* correct takeUntil usage to prevent memory leaks ([#175](https://github.com/qubic/wallet/issues/175)) ([6669cd9](https://github.com/qubic/wallet/commit/6669cd98fdaffd3b66db9497e158599e2ebc30a0))
* error snackbar text not visible in light mode for unlock vault ([b5adb15](https://github.com/qubic/wallet/commit/b5adb157aa3544628e4b431efceb585719393cc9))
* explorer icon color in light theme and centralize explorer URLs ([3593606](https://github.com/qubic/wallet/commit/35936066538f278fd5919fd82738250989ae9e10))
* improve epoch navigation performance and prevent duplicate API calls ([b3f0c22](https://github.com/qubic/wallet/commit/b3f0c228486ea47f0318caa88b8224d8b1c3979a))
* initialize dashboard balance data on first vault import ([a43d532](https://github.com/qubic/wallet/commit/a43d5329a794bd16e53a5539da88116e7585f1e6))
* multiple minor improvements ([#168](https://github.com/qubic/wallet/issues/168)) ([96b9fe5](https://github.com/qubic/wallet/commit/96b9fe595a35c1eb7ef6c23f79bc634b57d3581a))
* only show no data message when search filter is applied ([5fb932c](https://github.com/qubic/wallet/commit/5fb932c3433e2fce6b53cd10c0a64a5c8bcc34a5))
* refresh dashboard when switching between vault files ([#173](https://github.com/qubic/wallet/issues/173)) ([d19a987](https://github.com/qubic/wallet/commit/d19a987fd15e3f01d29580baa5701a41b22114f0))
* remove dead code checkQualitySeed and related functions ([42e5d2d](https://github.com/qubic/wallet/commit/42e5d2d0f62f3e9c06f7a695ab9e538612fa2e39))
* remove server-dir from FTP deployment config ([4c1ed98](https://github.com/qubic/wallet/commit/4c1ed983dd2559e36b2a3e9305039001a54ac04f))
* update asset transfer warning message text ([ddc355a](https://github.com/qubic/wallet/commit/ddc355ab1d57b5c7bd5ebae8e2fc81b781df34a7))
* update build command in README.md ([0d2189b](https://github.com/qubic/wallet/commit/0d2189bf1d94a51930f1f00c811f468b175cc1ba))


### Features

* add address name and trx type resolution ([#159](https://github.com/qubic/wallet/issues/159)) ([540668a](https://github.com/qubic/wallet/commit/540668a473db41c5fce3a5961b9ddf9efb5b494c))
* add responsive timestamp display in transaction details ([#161](https://github.com/qubic/wallet/issues/161)) ([32882ea](https://github.com/qubic/wallet/commit/32882ea2c24b75feea4a5a11554e3716921cc6b6))
* display invalid identity errors inline in transfer forms ([3c1450b](https://github.com/qubic/wallet/commit/3c1450b600b087fc40a042142ca8293ca97d1581))
* improve asset transfers, form validation, and transaction display ([4cf7b80](https://github.com/qubic/wallet/commit/4cf7b807ea401feff6338a132883615c5f37f54b))
* managed by information added to Assets page ([#176](https://github.com/qubic/wallet/issues/176)) ([d664ca2](https://github.com/qubic/wallet/commit/d664ca2f33cabd4539fe49000b4c99bef4b674d7))

# [4.21.0-rc.1](https://github.com/qubic/wallet/compare/v4.20.2-rc.1...v4.21.0-rc.1) (2025-11-04)


### Bug Fixes

* add account alias to the trx cell fields ([bcac1e5](https://github.com/qubic/wallet/commit/bcac1e59b3bf3228d4e6800cf98d4a33e2ad3c6f))
* add send button visibility logic and send assets for QX managed only ([#180](https://github.com/qubic/wallet/issues/180)) ([09cc853](https://github.com/qubic/wallet/commit/09cc853edebd3cefe68217f7f09fb831c42b1819))
* correct takeUntil usage to prevent memory leaks ([#175](https://github.com/qubic/wallet/issues/175)) ([6669cd9](https://github.com/qubic/wallet/commit/6669cd98fdaffd3b66db9497e158599e2ebc30a0))
* error snackbar text not visible in light mode for unlock vault ([b5adb15](https://github.com/qubic/wallet/commit/b5adb157aa3544628e4b431efceb585719393cc9))
* explorer icon color in light theme and centralize explorer URLs ([3593606](https://github.com/qubic/wallet/commit/35936066538f278fd5919fd82738250989ae9e10))
* improve epoch navigation performance and prevent duplicate API calls ([b3f0c22](https://github.com/qubic/wallet/commit/b3f0c228486ea47f0318caa88b8224d8b1c3979a))
* initialize dashboard balance data on first vault import ([a43d532](https://github.com/qubic/wallet/commit/a43d5329a794bd16e53a5539da88116e7585f1e6))
* multiple minor improvements ([#168](https://github.com/qubic/wallet/issues/168)) ([96b9fe5](https://github.com/qubic/wallet/commit/96b9fe595a35c1eb7ef6c23f79bc634b57d3581a))
* only show no data message when search filter is applied ([5fb932c](https://github.com/qubic/wallet/commit/5fb932c3433e2fce6b53cd10c0a64a5c8bcc34a5))
* refresh dashboard when switching between vault files ([#173](https://github.com/qubic/wallet/issues/173)) ([d19a987](https://github.com/qubic/wallet/commit/d19a987fd15e3f01d29580baa5701a41b22114f0))
* remove dead code checkQualitySeed and related functions ([42e5d2d](https://github.com/qubic/wallet/commit/42e5d2d0f62f3e9c06f7a695ab9e538612fa2e39))
* update asset transfer warning message text ([ddc355a](https://github.com/qubic/wallet/commit/ddc355ab1d57b5c7bd5ebae8e2fc81b781df34a7))


### Features

* add address name and trx type resolution ([#159](https://github.com/qubic/wallet/issues/159)) ([540668a](https://github.com/qubic/wallet/commit/540668a473db41c5fce3a5961b9ddf9efb5b494c))
* add responsive timestamp display in transaction details ([#161](https://github.com/qubic/wallet/issues/161)) ([32882ea](https://github.com/qubic/wallet/commit/32882ea2c24b75feea4a5a11554e3716921cc6b6))
* display invalid identity errors inline in transfer forms ([3c1450b](https://github.com/qubic/wallet/commit/3c1450b600b087fc40a042142ca8293ca97d1581))
* improve asset transfers, form validation, and transaction display ([4cf7b80](https://github.com/qubic/wallet/commit/4cf7b807ea401feff6338a132883615c5f37f54b))
* managed by information added to Assets page ([#176](https://github.com/qubic/wallet/issues/176)) ([d664ca2](https://github.com/qubic/wallet/commit/d664ca2f33cabd4539fe49000b4c99bef4b674d7))

## [4.20.2-rc.1](https://github.com/qubic/wallet/compare/v4.20.1...v4.20.2-rc.1) (2025-10-19)


### Bug Fixes

* remove server-dir from FTP deployment config ([4c1ed98](https://github.com/qubic/wallet/commit/4c1ed983dd2559e36b2a3e9305039001a54ac04f))
* update build command in README.md ([0d2189b](https://github.com/qubic/wallet/commit/0d2189bf1d94a51930f1f00c811f468b175cc1ba))
