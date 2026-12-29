self.addEventListener('push', e => e.waitUntil(self.registration.showNotification('Smena ishlari', { body: e.data ? e.data.text() : '', vibrate: [500, 200, 500, 200, 500], requireInteraction: true, tag: 'smena-' + Date.now() })));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow(self.registration.scope)); });
