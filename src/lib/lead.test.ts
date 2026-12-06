import assert from 'node:assert/strict'
import { validateLead, toLeadInput, type LeadInput } from './lead.ts'

const ok: LeadInput = { name: 'Алия', contact: '@aliya_kz', topic: 'Монтаж Reels', link: '', comment: '', consent: true, website: '' }
assert.deepEqual(validateLead(ok), {})
assert.deepEqual(validateLead({ ...ok, contact: '+7 (701) 123-45-67' }), {})
assert.deepEqual(validateLead({ ...ok, link: 'https://drive.google.com/x' }), {})

const bad = validateLead({ ...ok, name: 'А', contact: '@abc', topic: 'x', link: 'javascript:alert(1)', comment: 'я'.repeat(1001), consent: false })
assert.deepEqual(Object.keys(bad).sort(), ['comment', 'consent', 'contact', 'link', 'name', 'topic'])
assert.ok(validateLead({ ...ok, contact: '87011234567' }).contact)
assert.ok(validateLead({ ...ok, contact: '@' + 'a'.repeat(33) }).contact)

const coerced = toLeadInput({ name: 5, consent: 'true', website: 'bot' })
assert.equal(coerced.name, '')
assert.equal(coerced.consent, false)
assert.equal(coerced.website, 'bot')
assert.deepEqual(Object.keys(validateLead(toLeadInput(null))).sort(), ['consent', 'contact', 'name', 'topic'])
console.log('lead.test: ok')
