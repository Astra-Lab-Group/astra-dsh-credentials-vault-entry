# Changelog

All notable changes to this package are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/), and versions follow
[Semantic Versioning](https://semver.org/).

## [0.1.0-alpha.3] — 2026-12-25

### Changed

- The published `0.1.0-alpha.2` predates the rename and still names the old
  `astra-dsh-credentials-keepassxc` peer, so an install could not resolve it.
  This version carries the renamed `@astra-lab-group/astra-dsh-vault-keepassxc`
  peer, and the peer ranges are carets instead of exact pins so the packages
  can move together.

## [0.1.0-alpha.2] — 2026-12-19

### Changed

- Republished through the release workflow after the trusted publisher was
  bound, so the tarball carries a provenance attestation.

## [0.1.0-alpha.1] — 2026-12-19

### Added

- The first standalone release: the credentials composition entry, split out of
  the `astra-harness` tree — one `ctx.credentials` service with the vault chain
  and its local layers behind it.
