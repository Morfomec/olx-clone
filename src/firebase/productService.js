import { doc, updateDoc } from "firebase/firestore";
import { db } from "./firebase";

export const markProductSold = async (productId) => {
  const productRef = doc(db, "products", productId);
  await updateDoc(productRef, { sold: true });
};