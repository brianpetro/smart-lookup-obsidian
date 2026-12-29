import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitize_query, create_debounced_submit } from './lookup_query_utils.js';

test('sanitize_query trims strings and rejects non-strings', () => {
  assert.equal(sanitize_query('  hello world  '), 'hello world');
  assert.equal(sanitize_query(''), '');
  assert.equal(sanitize_query(null), '');
  assert.equal(sanitize_query(undefined), '');
  assert.equal(sanitize_query(42), '');
});

function use_window_timers(t) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'window');
  t.mock.timers.enable({ apis: ['setTimeout'] });
  globalThis.window = { setTimeout, clearTimeout };
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'window', previous);
    else delete globalThis.window;
  });
}

test('create_debounced_submit executes latest queued value only', (t) => {
  use_window_timers(t);
  const calls = [];
  const submit = create_debounced_submit((value) => {
    calls.push(value);
  }, 5);

  submit('first');
  submit('second');

  t.mock.timers.tick(5);

  assert.deepEqual(calls, ['second']);
});

test('create_debounced_submit cancel prevents scheduled invocation', (t) => {
  use_window_timers(t);
  const calls = [];
  const submit = create_debounced_submit((value) => {
    calls.push(value);
  }, 10);

  submit('will-cancel');
  submit.cancel();

  t.mock.timers.tick(10);

  assert.deepEqual(calls, []);
});
