import test from 'node:test';
import assert from 'node:assert/strict';
import { registerUser, authenticateUser, broadcastNotification, createNotification } from '../src/app.js';

test('registerUser stores a user with a hashed password', () => {
  const users = registerUser('alice', 'secret123');
  assert.equal(users.length, 1);
  assert.equal(users[0].username, 'alice');
  assert.notEqual(users[0].password, 'secret123');
});

test('authenticateUser returns true for correct credentials', () => {
  registerUser('bob', 'mypassword');
  assert.equal(authenticateUser('bob', 'mypassword'), true);
});

test('authenticateUser returns false for incorrect credentials', () => {
  registerUser('carol', 'password1');
  assert.equal(authenticateUser('carol', 'wrong'), false);
});

test('createNotification returns a message with category', () => {
  const notification = createNotification('Welcome', 'info');
  assert.equal(notification.message, 'Welcome');
  assert.equal(notification.category, 'info');
});

test('broadcastNotification publishes to subscribers', () => {
  const events = [];
  const unsub = broadcastNotification('System update', 'info', (message) => {
    events.push(message);
  });
  unsub();
  assert.equal(events.length, 1);
  assert.match(events[0], /System update/);
});
