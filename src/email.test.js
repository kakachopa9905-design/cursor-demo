const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
  extractEmails,
  isValidEmail,
  getValidEmails,
  getUniqueValidEmails,
} = require('./email');

describe('extractEmails', () => {
  it('returns emails from member objects', () => {
    const members = [
      { name: 'Alice', email: 'alice@example.com' },
      { name: 'Bob', email: 'bob@example.com' },
    ];
    assert.deepEqual(extractEmails(members), ['alice@example.com', 'bob@example.com']);
  });

  it('returns empty array for non-array input', () => {
    assert.deepEqual(extractEmails(null), []);
    assert.deepEqual(extractEmails('not-an-array'), []);
  });
});

describe('isValidEmail', () => {
  it('accepts valid email strings', () => {
    assert.equal(isValidEmail('user@example.com'), true);
  });

  it('rejects invalid email strings', () => {
    assert.equal(isValidEmail('not-an-email'), false);
    assert.equal(isValidEmail(''), false);
    assert.equal(isValidEmail(null), false);
  });
});

describe('getValidEmails', () => {
  it('returns only valid emails from members', () => {
    const members = [
      { name: 'Alice', email: 'alice@example.com' },
      { name: 'Bob', email: 'invalid-email' },
      { name: 'Carol', email: 'carol@example.org' },
    ];
    assert.deepEqual(getValidEmails(members), [
      'alice@example.com',
      'carol@example.org',
    ]);
  });

  it('returns empty array for non-array input', () => {
    assert.deepEqual(getValidEmails(undefined), []);
  });
});

describe('getUniqueValidEmails', () => {
  it('returns unique valid emails from members', () => {
    const members = [
      { name: 'Alice', email: 'alice@example.com' },
      { name: 'Bob', email: 'alice@example.com' },
      { name: 'Carol', email: 'carol@example.org' },
      { name: 'Dave', email: 'invalid-email' },
    ];
    assert.deepEqual(getUniqueValidEmails(members), [
      'alice@example.com',
      'carol@example.org',
    ]);
  });

  it('returns empty array for non-array input', () => {
    assert.deepEqual(getUniqueValidEmails(null), []);
  });
});
