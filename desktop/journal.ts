import { readFile, rename, writeFile } from 'node:fs/promises'

export const topics = ['bounds', 'windows', 'routes'] as const
export type Topic = typeof topics[number]
export type Notes = Partial<Record<Topic, string>>
export interface Vault {
  isAsyncEncryptionAvailable(): Promise<boolean>
  encryptStringAsync(text: string): Promise<Buffer>
  decryptStringAsync(data: Buffer): Promise<{ result: string }>
}

export function validate(value: unknown): Notes {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('Invalid notes')
  const notes: Notes = {}
  for (const [id, text] of Object.entries(value)) {
    if (!topics.includes(id as Topic) || typeof text !== 'string' || text.length > 32000)
      throw Error('Invalid entry')
    notes[id as Topic] = text
  }
  return notes
}

export function journal(file: string, vault: Vault) {
  let pending = Promise.resolve()
  let opened = false
  async function requireEncryption() {
    if (!await vault.isAsyncEncryptionAvailable()) throw Error('Encryption is unavailable')
  }
  return {
    async load(): Promise<Notes> {
      await pending
      await requireEncryption()
      let bytes: Buffer
      try { bytes = await readFile(file) }
      catch (err) {
        if ((err as NodeJS.ErrnoException).code !== 'ENOENT') throw err
        opened = true
        return {}
      }
      const { result } = await vault.decryptStringAsync(bytes)
      const notes = validate(JSON.parse(result))
      opened = true
      return notes
    },
    async save(value: unknown) {
      if (!opened) throw Error('Open notes first')
      const text = JSON.stringify(validate(value))
      const write = pending.then(async () => {
        await requireEncryption()
        const bytes = await vault.encryptStringAsync(text)
        await writeFile(file + '.tmp', bytes, { mode: 0o600, flush: true })
        await rename(file + '.tmp', file)
      })
      pending = write.catch(() => {})
      return write
    }
  }
}
