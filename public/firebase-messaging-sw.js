importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyB8W30bkpr0xqoxY_cJdkbx9j7Y_c_yYqc",
  authDomain: "push-notification-6a38b.firebaseapp.com",
  projectId: "push-notification-6a38b",
  storageBucket: "push-notification-6a38b.firebasestorage.app",
  messagingSenderId: "480989592024",
  appId: "1:480989592024:web:cbcc6bf1e94c139344daad",
  measurementId: "G-K7FH301D43"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/firebase-logo.png'
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
