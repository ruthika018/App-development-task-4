const users = [];
const notifications = [];
const subscribers = new Set();

function hashPassword(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i += 1) {
    hash = (hash << 5) - hash + password.charCodeAt(i);
    hash |= 0;
  }
  return String(hash);
}

export function registerUser(username, password) {
  const existingUser = users.find((user) => user.username === username);
  if (existingUser) {
    return users;
  }

  const user = {
    id: users.length + 1,
    username,
    password: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  return users;
}

export function authenticateUser(username, password) {
  const user = users.find((entry) => entry.username === username);
  if (!user) {
    return false;
  }
  return user.password === hashPassword(password);
}

export function createNotification(message, category = 'info') {
  const notification = {
    id: notifications.length + 1,
    message,
    category,
    createdAt: new Date().toISOString(),
  };
  notifications.push(notification);
  return notification;
}

export function broadcastNotification(message, category = 'info', callback = null) {
  const notification = createNotification(message, category);
  const payload = `${notification.message} [${notification.category}]`;

  subscribers.forEach((subscriber) => subscriber(payload));
  if (callback) {
    callback(payload);
  }

  return () => {
    subscribers.delete(callback);
  };
}

export function subscribeToNotifications(callback) {
  subscribers.add(callback);
  return () => subscribers.delete(callback);
}

export function getNotifications() {
  return notifications;
}

export function getUsers() {
  return users;
}
