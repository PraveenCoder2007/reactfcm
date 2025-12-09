import React, { useState, useEffect } from 'react';
import { requestNotificationPermission, onMessageListener } from './firebase';
import './App.css';

function App() {
  const [token, setToken] = useState('');
  const [notification, setNotification] = useState({ title: '', body: '' });
  const [notificationHistory, setNotificationHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    onMessageListener()
      .then((payload) => {
        const newNotif = {
          title: payload.notification.title,
          body: payload.notification.body,
          time: new Date().toLocaleTimeString()
        };
        setNotification(newNotif);
        setNotificationHistory(prev => [newNotif, ...prev]);
        console.log('📩 FCM Message Received:', payload);
      })
      .catch((err) => console.log('Failed to receive message: ', err));
  }, []);

  const handleGetToken = async () => {
    const fcmToken = await requestNotificationPermission();
    if (fcmToken) {
      setToken(fcmToken);
    }
  };

  const sendNotification = async (title, body) => {
    setLoading(true);
    console.log('\n=== STEP 3: SEND NOTIFICATION REQUEST ===');
    console.log('🚀 React App → Node.js Server');
    console.log('📤 Sending:', { title, body, token: token.substring(0, 20) + '...' });
    
    try {
      const response = await fetch('http://localhost:3001/send-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, title, body })
      });
      const data = await response.json();
      console.log('\n=== STEP 4: FCM RESPONSE ===');
      console.log('✅ Server → Firebase → Success');
      console.log('📨 Message ID:', data.response);
      console.log('💡 Firebase has queued your notification for delivery');
      alert('✅ Notification sent via FCM!');
    } catch (error) {
      console.error('❌ Error:', error);
      alert('❌ Failed to send notification');
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <h1>🔔 FCM Notification Test</h1>
      
      <button onClick={handleGetToken} disabled={token}>Enable Notifications</button>
      
      {token && (
        <>
          <div className="token-box">
            <h3>📱 Your FCM Token:</h3>
            <textarea readOnly value={token} rows="3" />
            <button onClick={() => navigator.clipboard.writeText(token)}>Copy Token</button>
            <p className="info">✓ Connected to Firebase Cloud Messaging</p>
          </div>

          <div className="actions">
            <h3>Send Test Notifications:</h3>
            <button onClick={() => sendNotification('Order Confirmed', 'Your order #12345 has been placed!')} disabled={loading}>
              📦 Order Notification
            </button>
            <button onClick={() => sendNotification('Payment Success', 'Payment of $99.99 received!')} disabled={loading}>
              💳 Payment Notification
            </button>
            <button onClick={() => sendNotification('Delivery Update', 'Your package is out for delivery!')} disabled={loading}>
              🚚 Delivery Notification
            </button>
            <button onClick={() => sendNotification('Promo Alert', 'Get 50% off on your next order!')} disabled={loading}>
              🎉 Promo Notification
            </button>
          </div>

          {notificationHistory.length > 0 && (
            <div className="history-box">
              <h3>📋 Notification History ({notificationHistory.length})</h3>
              {notificationHistory.map((notif, index) => (
                <div key={index} className="history-item">
                  <div className="history-time">{notif.time}</div>
                  <div className="history-title">{notif.title}</div>
                  <div className="history-body">{notif.body}</div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;

/* 
How FCM Works:
1. User clicks button → React app sends request to your Node.js server
2. Server uses Firebase Admin SDK → Sends message to FCM servers
3. FCM servers → Route notification to user's device using FCM token
4. Browser receives notification → Shows popup + triggers onMessage listener
5. App displays notification in UI + adds to history

Check browser console (F12) to see detailed logs!
*/
