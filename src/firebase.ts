import { initializeApp } from 'firebase/app'
import { getAnalytics, isSupported, setAnalyticsCollectionEnabled, type Analytics } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

let analytics: Analytics | null = null

/** Liga ou desliga as estatísticas. Só é chamado depois de um aceite. */
export async function setAnalytics(isAllowed: () => boolean): Promise<void> {
  if (!analytics) {
    if (!(await isSupported()) || !isAllowed()) return
    analytics = getAnalytics(initializeApp(firebaseConfig))
  }
  setAnalyticsCollectionEnabled(analytics, isAllowed())
}
