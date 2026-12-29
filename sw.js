self.addEventListener('push', e => e.waitUntil(self.registration.showNotification('Smena ishlari', { body: e.data ? e.data.text() : '', vibrate: [300, 100, 300] })));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow(self.registration.scope)); });
