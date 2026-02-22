import {
    updateDoc,
    getDoc,
    doc,
    setDoc
} from "firebase/firestore";

import { db } from "./firebase";

export const getUserCart = async (userId) => {
    const ref = doc(db, "carts", userId);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data().items || [] : [];
};

export const saveUserCart = async (userId, items) => {
    const ref = doc(db, "carts", userId);
    await setDoc(ref, { items });
};



export const clearUserCart = async (userId) => {
  const ref = doc(db, "carts", userId);
  await updateDoc(ref, { items: [] });
};