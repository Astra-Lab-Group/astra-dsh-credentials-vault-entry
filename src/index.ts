/**
 * The credentials composition entry.
 *
 * One service, two answer sources: the vault answers first, the local layers
 * answer everything the vault does not, and writes always land locally. The
 * vault is optional — without it this entry behaves exactly like the local
 * provider, which keeps the baseline runnable on a machine with no store.
 * @module astra-dsh-credentials-vault-entry
 */

import type { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import { launchEnvironmentOf } from '@deepseek-ai/dsh-launch-environment'
import {
  ChainedCredentialProvider,
  type CredentialDelegate,
  type VaultBackend,
} from 'astra-dsh-credentials'
import {
  LocalCredentialSource,
  resolveSpec,
  type LaunchEnvironmentLike,
  type LoggerLike,
} from 'astra-dsh-credentials-local'
import KeepassxcVaultBackend from '@astra-lab-group/astra-dsh-vault-keepassxc'

export const name = 'credentials-vault-entry'

/** The local document the layers read and write. */
export interface LocalOptions {
  /** Path of the credentials document, absolute or relative to the home. */
  path: string
  /** The harness home the document lives under when `path` is relative. */
  dshHome: string
  /** Watch the document for external edits. */
  watch?: boolean
  /** Debounce window for those watchers, in milliseconds. */
  debounceMs?: number
}

/** The optional vault in front of the local layers. */
export interface VaultOptions {
  /** Backend selector; only the KeePassXC backend ships today. */
  kind?: 'keepassxc'
  /** The `.kdbx` database to read. */
  database: string
  /** Environment variable holding the database password. */
  passwordEnv?: string
  /** Group the references resolve under. */
  group: string
  /** Explicit field mapping, when the convention does not fit. */
  map?: Record<string, { entry: string; field: string }>
}

export interface Config {
  local: LocalOptions
  vault?: VaultOptions
}

export const Config = z.object({
  local: z.object({
    path: z.string(),
    dshHome: z.string(),
    watch: z.boolean().default(true),
    debounceMs: z.number().min(0).default(100),
  }),
  vault: z.any(),
})

/**
 * Mount the chain as the `credentials` service.
 *
 * The chain registers the service name itself; this entry only wires the parts
 * together and keeps the vault's lifetime tied to the context.
 */
export function apply(ctx: Context, config: Config): void {
  // A holder rather than a plain let: the source's callbacks fire before the
  // chain exists, and a const assignment cannot be hoisted into them.
  const mounted: { chain?: ChainedCredentialProvider } = {}

  const source = new LocalCredentialSource({
    spec: resolveSpec(config.local as Parameters<typeof resolveSpec>[0]),
    launchEnvironment: () => launchEnvironmentOf(ctx) as unknown as LaunchEnvironmentLike,
    logger: ctx.logger as unknown as LoggerLike,
    notify: {
      updated: ref => mounted.chain?.notifyRef(ref),
      recordUpdated: key => mounted.chain?.notifyRecord(key),
    },
  })

  const vault: VaultBackend | undefined =
    config.vault === undefined
      ? undefined
      : new KeepassxcVaultBackend({
        database: config.vault.database,
        ...(config.vault.passwordEnv === undefined
          ? {}
          : { passwordEnv: config.vault.passwordEnv }),
        group: config.vault.group,
        ...(config.vault.map === undefined ? {} : { map: config.vault.map }),
      })

  const delegate = source as unknown as CredentialDelegate
  mounted.chain = new ChainedCredentialProvider(ctx, delegate, vault, (backendId, ref, error) => {
    ctx.logger.warn('credentials: %s could not answer %o: %o', backendId, ref, error)
  })

  ctx.effect(() => () => {
    void vault?.close()
  })
}

export default apply
