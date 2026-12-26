import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContact, validateGetStarted, looksSensitive } from '../src/lib/validation';

const gs = { name: 'Jane Doe', email: 'Jane@Example.com', country: 'Nigeria', service: 'EB-2 NIW', field: 'Biomedical research', stage: 'Just starting', summary: 'I would like help organizing my publications and a proposed activity plan.', contactMethod: 'email', consent: true };
const ct = { name: 'Al Bo', email: 'a@b.co', country: 'Canada', service: 'Law firm contract support', message: 'We are a firm and would like to discuss contract research.', contactMethod: 'whatsapp', topic: 'law-firm', consent: true };

test('valid get-started passes and normalizes email', () => {
  const r = validateGetStarted(gs); assert.equal(r.ok, true); if (r.ok) assert.equal(r.data.email, 'jane@example.com');
});
test('get-started rejects bad email, short name, unknown service, missing country, no acknowledgment', () => {
  const r = validateGetStarted({ ...gs, email: 'nope', name: 'J', service: 'Hack', country: '', consent: false });
  assert.equal(r.ok, false);
  if (!r.ok) for (const k of ['email', 'name', 'service', 'country', 'consent'] as const) assert.ok(r.errors[k], k);
});
test('optional fields may be empty; unknown stage is dropped', () => {
  const r = validateGetStarted({ ...gs, field: '', stage: 'bogus' }); assert.equal(r.ok, true); if (r.ok) { assert.equal(r.data.field, ''); assert.equal(r.data.stage, ''); }
});
test('sensitive identifiers are detected but normal text is not', () => {
  assert.equal(looksSensitive('my ssn is 123-45-6789'), true);
  assert.equal(looksSensitive('Passport number: X1234567'), true);
  assert.equal(looksSensitive('A-number A123456789'), true);
  assert.equal(looksSensitive('receipt EAC2512345678'), true);
  assert.equal(looksSensitive('card 4111 1111 1111 1111'), true);
  assert.equal(looksSensitive('order 1234 5678 9012 3456'), false);
  assert.equal(looksSensitive('I have 12 years of experience and 3 publications since 2019.'), false);
});
test('sensitive data and link spam are rejected', () => {
  assert.equal(validateGetStarted({ ...gs, summary: 'Please see my SSN 123-45-6789 for details about me' }).ok, false);
  assert.equal(validateContact({ ...ct, message: 'http://a.com http://b.com http://c.com buy now please' }).ok, false);
  assert.equal(validateGetStarted({ ...gs, field: 'EAC2512345678' }).ok, false);
});
test('contact: valid, topic defaults to general, bad topic ignored', () => {
  const r = validateContact({ ...ct, topic: 'weird' }); assert.equal(r.ok, true); if (r.ok) assert.equal(r.data.topic, 'general');
  const r2 = validateContact(ct); assert.equal(r2.ok, true); if (r2.ok) { assert.equal(r2.data.topic, 'law-firm'); assert.equal(r2.data.contactMethod, 'whatsapp'); }
});
test('html in names and control characters; lengths are capped', () => {
  assert.equal(validateContact({ ...ct, name: '<script>x</script>' }).ok, false);
  const r = validateGetStarted({ ...gs, name: 'Jane\u0000 Doe', summary: 'x'.repeat(5000) });
  assert.equal(r.ok, true); if (r.ok) { assert.equal(r.data.name, 'Jane Doe'); assert.equal(r.data.summary.length, 1200); }
});
