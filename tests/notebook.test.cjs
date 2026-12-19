const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const { journal, validate } = require('../dist/journal.cjs')
const { fitWindowToWorkArea } = require('../dist/windowBounds.cjs')

function setup(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'community-test-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  // Test double for ordering and failure cases. The desktop smoke test uses the OS vault.
  const vault = {
    isAsyncEncryptionAvailable: async () => true,
    encryptStringAsync: async text => Buffer.from(text).reverse(),
    decryptStringAsync: async bytes => ({ result: Buffer.from(bytes).reverse().toString() })
  }
  const file = path.join(dir, 'notes.enc')
  return { file, vault, book: journal(file, vault) }
}

test('rejects unknown fields, non-text notes and oversized input', () => {
  for (const v of [null, [], {other:'a'}, {bounds:15}, {routes:'x'.repeat(32001)},
    JSON.parse('{"__proto__":"oops"}')]) assert.throws(() => validate(v))
  assert.deepEqual(validate({routes:'x'.repeat(32000)}), {routes:'x'.repeat(32000)})
})

test('round-trips multiple notes after a restart', async t => {
  const { file, vault, book } = setup(t)
  assert.deepEqual(await book.load(), {})
  const notes = { bounds:'hi → 5', routes:'BFS\nO(V+E)' }
  await book.save(notes)
  assert.deepEqual(await journal(file, vault).load(), notes)
  assert.equal(fs.existsSync(file + '.tmp'), false)
})

test('preserves the last save when requests overlap', async t => {
  const { book } = setup(t)
  await book.load()
  await Promise.all(['one','two','three'].map(bounds => book.save({bounds})))
  assert.deepEqual(await book.load(), {bounds:'three'})
})

test('unavailable encryption never falls back to writing plain text', async t => {
  const { file, vault, book } = setup(t)
  await book.load()
  vault.isAsyncEncryptionAvailable = async () => false
  await assert.rejects(book.save({ routes:'draft' }))
  assert.equal(fs.existsSync(file), false)
  assert.equal(fs.existsSync(file + '.tmp'), false)
})

test('damaged notes cannot be overwritten after a failed open', async t => {
  const { book, file } = setup(t)
  fs.writeFileSync(file, 'invalid')
  await assert.rejects(book.load())
  await assert.rejects(book.save({}))
  assert.equal(fs.readFileSync(file, 'utf8'), 'invalid')
})

test('a failed encryption leaves the previous save intact and allows retries', async t => {
  const { book, vault } = setup(t)
  await book.load()
  await book.save({ routes:'A' })
  const encrypt = vault.encryptStringAsync
  vault.encryptStringAsync = async () => { throw Error('unavailable') }
  await assert.rejects(book.save({routes:'B'}))
  assert.deepEqual(await book.load(), {routes:'A'})
  vault.encryptStringAsync = encrypt
  await book.save({routes:'C'})
  assert.deepEqual(await book.load(), {routes:'C'})
})

test('the practice window fits a small secondary display', () => {
  const area = { x:-640, y:0, width:640, height:480 }
  assert.deepEqual(fitWindowToWorkArea({x:50,y:-10,width:1100,height:760},area),area)
})

test('a window past the bottom-right edge moves into the work area without resizing', () => {
  const area = { x:100, y:50, width:1200, height:800 }
  const requested = { x:950, y:600, width:800, height:600 }
  assert.deepEqual(fitWindowToWorkArea(requested, area), {
    x:500, y:250, width:800, height:600
  })
})
