# 🔔 How FCM Notifications Work

## Architecture Flow

```
[React App] → [Node.js Server] → [Firebase FCM] → [User's Browser]
```

## Step-by-Step Process

### 1. **Initial Setup (One-time)**
```javascript
// src/firebase.js
- Initialize Firebase with your config
- Get messaging instance
- Request notification permission
- Get FCM token (unique device identifier)
```

**Code Location:** `src/firebase.js` - `requestNotificationPermission()`

---

### 2. **Sending Notification (When button clicked)**

**Frontend (React):**
```javascript
// src/App.js - sendNotification()
fetch('http://localhost:3001/send-notification', {
  method: 'POST',
  body: JSON.stringify({
    token: 'user_fcm_token',
    title: 'Order Confirmed',
    body: 'Your order has been placed!'
  })
})
```

**Backend (Node.js):**
```javascript
// server.js
admin.messaging().send({
  notification: { title, body },
  token: fcm_token
})
```

**Code Location:** 
- Frontend: `src/App.js` - `sendNotification()`
- Backend: `server.js` - `/send-notification` endpoint

---

### 3. **Firebase Processing**
- Your server sends message to Firebase FCM servers
- FCM validates the token
- FCM routes notification to correct device/browser
- Returns message ID on success

**Firebase Admin SDK handles this automatically**

---

### 4. **Receiving Notification**

**Service Worker (Background):**
```javascript
// public/firebase-messaging-sw.js
messaging.onBackgroundMessage((payload) => {
  // Shows notification when app is in background
  self.registration.showNotification(title, options);
})
```

**React App (Foreground):**
```javascript
// src/firebase.js - onMessageListener()
onMessage(messaging, (payload) => {
  // Receives notification when app is open
  // Updates UI with notification data
})
```

**Code Location:**
- Background: `public/firebase-messaging-sw.js`
- Foreground: `src/firebase.js` - `onMessageListener()`

---

## Key Components

### FCM Token
- Unique identifier for each device/browser
- Generated when user grants notification permission
- Used to target specific device for notifications
- **Location:** Displayed in app after enabling notifications

### VAPID Key
- Public key for web push authentication
- Links your web app to Firebase project
- **Location:** `src/firebase.js` line 21

### Service Account Key
- Private credentials for server authentication
- Allows your backend to send notifications
- **Location:** `serviceAccountKey.json` (keep secret!)

---

## Testing the Flow

1. **Open Browser Console (F12)**
2. **Click "Enable Notifications"**
   - Console shows: Token generation
3. **Click any notification button**
   - Console shows: 
     - 🚀 Sending to FCM
     - ✅ FCM Response with message ID
4. **Server Terminal shows:**
   - ✅ Notification sent successfully
   - Message ID from Firebase
5. **Browser shows:**
   - Notification popup
   - 📩 FCM Message Received in console
   - Notification added to history

---

## Firebase Console Monitoring

Unfortunately, Firebase Console doesn't show real-time logs for API-sent notifications.

**What you CAN see:**
- Cloud Messaging → Campaigns (only for console-sent notifications)
- Project Settings → Service Accounts (API usage)

**What you CANNOT see:**
- Individual API notification delivery status
- Real-time notification logs

**Best Practice:** Use server logs (already implemented in `server.js`)

---

## Code Files Reference

| File | Purpose |
|------|---------|
| `src/firebase.js` | Firebase config, token generation, message listener |
| `src/App.js` | UI, send notification requests |
| `server.js` | Backend API, sends to FCM using Admin SDK |
| `public/firebase-messaging-sw.js` | Service worker for background notifications |
| `serviceAccountKey.json` | Server authentication credentials |

---

## Common Issues

**Notification not received?**
- Check browser console for errors
- Verify notification permission granted
- Check server terminal for FCM errors
- Ensure service worker is registered

**Token not generating?**
- Check VAPID key is correct
- Verify Firebase config
- Check browser supports notifications

**Server errors?**
- Verify serviceAccountKey.json exists
- Check Firebase Admin SDK initialized
- Ensure token is valid
