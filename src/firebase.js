// IMPORTANT: Replace the firebaseConfig placeholder below with your Firebase project config.
// Create a Firebase project at https://console.firebase.google.com/
// Enable Firestore and Storage (Rules can be set permissive for testing, but secure before production).
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, updateDoc, doc, serverTimestamp } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

// const firebaseConfig = {
//   apiKey: "REPLACE_ME",
//   authDomain: "REPLACE_ME",
//   projectId: "REPLACE_ME",
//   storageBucket: "REPLACE_ME",
//   messagingSenderId: "REPLACE_ME",
//   appId: "REPLACE_ME"
// };
const firebaseConfig = {
  apiKey: "AIzaSyAaZIsnpxLBiTMvlhqThWvc1lZS-h1RAbo",
  authDomain: "ss-graphic.firebaseapp.com",
  projectId: "ss-graphic",
  storageBucket: "ss-graphic.firebasestorage.app",
  messagingSenderId: "970746993824",
  appId: "1:970746993824:web:05b2e5bf23b69c391d3dc5",
  measurementId: "G-5GLERFKBGV"
};



const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);

// helper methods exported for convenience
export async function addOrder(data, file) {
  try {
    let fileUrl = null;
    if (file) {
      const storageRef = ref(storage, `uploads/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      fileUrl = await getDownloadURL(storageRef);
    }
    const docRef = await addDoc(collection(db, "orders"), {
      ...data,
      fileUrl,
      status: "Pending",
      createdAt: serverTimestamp()
    });
    return { id: docRef.id };
  } catch (e) {
    console.error("addOrder error", e);
    throw e;
  }
}

export async function fetchOrders() {
  const snap = await getDocs(collection(db, "orders"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function updateOrderStatus(id, status) {
  const d = doc(db, "orders", id);
  await updateDoc(d, { status });
}