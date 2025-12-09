import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyB8W30bkpr0xqoxY_cJdkbx9j7Y_c_yYqc",
  authDomain: "push-notification-6a38b.firebaseapp.com",
  projectId: "push-notification-6a38b",
  storageBucket: "push-notification-6a38b.firebasestorage.app",
  messagingSenderId: "480989592024",
  appId: "1:480989592024:web:cbcc6bf1e94c139344daad",
  measurementId: "G-K7FH301D43"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export const requestNotificationPermission = async () => {
  console.log('\n=== STEP 1: REQUEST NOTIFICATION PERMISSION ===');
  try {
    console.log('📱 Asking user for notification permission...');
    const permission = await Notification.requestPermission();
    console.log('✅ Permission result:', permission);
    
    if (permission === "granted") {
      console.log('\n=== STEP 2: GENERATE FCM TOKEN ===');
      console.log('🔑 Requesting FCM token from Firebase...');
      const token = await getToken(messaging, {
        vapidKey: "BDFaONtshcsAojs9ujZoWEb_YA7xPI7TOqMweR4XRdACVUNvDsom09JjKTUKvzs4yob7WbU2uom0SaZqz7p8b-w"
      });
      console.log('✅ FCM Token generated:', token);
      console.log('📍 This token identifies YOUR browser for notifications');
      return token;
    }
  } catch (error) {
    console.error("❌ Error getting notification permission:", error);
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      console.log('\n=== STEP 5: NOTIFICATION RECEIVED ===');
      console.log('📩 FCM delivered notification to browser');
      console.log('📦 Payload:', payload);
      console.log('📌 Title:', payload.notification.title);
      console.log('📌 Body:', payload.notification.body);
      resolve(payload);
    });
  });
