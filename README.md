---
description: "Composition entry: local credential layers behind a vault chain."
kind: "package-reference"
---

# astra-dsh-credentials-vault-entry

English | [中文](README.zh.md)

## Summary

The composition entry: local credential layers placed behind a vault chain, registering `ctx.credentials`.

## Table of Contents

- Model Experience
- Known Limitations and Deferred Work

## Dev Note

Developed in this repository: `pnpm run build` compiles and `pnpm run test` runs the suite.

## Model Experience

None, as the composition entry wires credential layers together before the harness starts serving.

#### KV Cache effect

It registers `ctx.credentials` and contributes nothing to a request; the providers that consume it keep secret values out of model context.

## Known Limitations and Deferred Work

- **Composition, not mechanism** — the local layers and the keepass backend it chains are owned by their own packages.
- **Configuration carries the store path** — the password arrives through an environment variable, never through the config file.
