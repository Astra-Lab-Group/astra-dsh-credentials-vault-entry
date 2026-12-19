import { describe, expect, it } from 'vitest'
import apply, { name } from '../src/index.ts'

describe('credentials-vault-entry', () => {
  it('exports the plugin name and an apply function', () => {
    expect(name).toBe('credentials-vault-entry')
    expect(typeof apply).toBe('function')
  })
})
