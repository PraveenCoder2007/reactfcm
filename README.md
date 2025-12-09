# React FCM Notification Test App

## Setup

1. Install dependencies:
```bash
npm install
```

2. Get your VAPID key from Firebase Console:
   - Go to Project Settings > Cloud Messaging
   - Under "Web Push certificates", generate a key pair
   - Copy the key and replace `YOUR_VAPID_KEY` in `src/firebase.js`

3. Start the app:
```bash
npm start
```

## Testing Notifications

1. Click "Enable Notifications" and allow browser permissions
2. Copy the FCM token displayed
3. Send a test notification from Firebase Console or use the token with your backend

## Send Test Notification via cURL

```bash
curl -X POST https://fcm.googleapis.com/fcm/send \
  -H "Authorization: key=YOUR_SERVER_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "YOUR_FCM_TOKEN",
    "notification": {
      "title": "Test Notification",
      "body": "This is a test message"
    }
  }'
```
