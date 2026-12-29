import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { abbreviations } from '@akiflow/timezones/abbreviations'

const require = createRequire(import.meta.url)
const commonjs = require('@akiflow/timezones/abbreviations')

assert.deepEqual(commonjs.abbreviations, abbreviations)
assert.deepEqual(abbreviations['Europe/Berlin'], { default: 'cet', dst: 'cest' })
assert.deepEqual(abbreviations['Asia/Bangkok'], { default: 'ict' })
assert.equal(abbreviations['Unknown/Zone'], undefined)

const loaded = Object.keys(require.cache).map(path => path.replace(/\\/g, '/'))
assert.ok(!loaded.some(path => /\/node_modules\/(?:luxon|@vvo\/tzdb)\//.test(path)))
