// import { useParams } from "react-router-dom";
// import { doc, getDoc , setDoc} from "firebase/firestore";
// import { db } from "../firebase/firebase";
// import { useEffect, useState } from "react";
// import { useDispatch } from "react-redux";
// import { addToCart } from "../store/slices/cartSlice";
// import { useAuth } from "../context/AuthContext";

// import { store } from "../store/store";
// import { getUserCart, saveUserCart } from "../firebase/cartService";

// function ProductDetails() {
//     const { id } = useParams();
//     const [product, setProducts] = useState(null); 

//     const dispatch = useDispatch();
//     const { user } = useAuth();

//     useEffect(() => {
//         const fetchProduct = async () =>  {
//             const ref = doc(db, "products", id);
//             const snap = await getDoc(ref);
//             if (snap.exists()) {
//                 setProducts({ 
//                     id: snap.id, 
//                     ...snap.data()
//                 });
//             }
//         };
//         fetchProduct();
//     }, [id]);

//     if (!product) return <p>Loading...</p>

//     // if (product.sold) {
//     //     return <p className="text-red-500">Sold</p>;
//     // }

//     const handleAddToCart = async () => {
//         if (!user) {
//             alert("Login first");
//             return;
//         }

//         const cleanProduct = {
//             ...product,
//             qty: 1
//         };

//         // 1. Update Redux
//         dispatch(addToCart(cleanProduct));

//         // 2. Update Firestore
//         const existingItems = await getUserCart(user.uid);

//         const found = existingItems.find(i => i.id === cleanProduct.id);

//         let updatedItems;

//         if (found) {
//             updatedItems = existingItems.map(i =>
//             i.id === cleanProduct.id ? { ...i, qty: i.qty + 1 } : i
//             );
//         } else {
//             updatedItems = [...existingItems, cleanProduct];
//         }

//         await saveUserCart(user.uid, updatedItems);
//     };

//     return (
//         <div className="max-w-4xl mx-auto p-6">

//         {product.image && (
//             <img
//                 src={product.image}
//                 className="w-full h-80 object-cover rounded-lg"
//             />
//         )}

//         <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
//         <p className="text-gray-600 mt-2">{product.description}</p>
//         <p className="text-xl font-semibold mt-3">₹ {product.price}</p>

//         {!product.sold ? (
//             <button
//             onClick={handleAddToCart}
//             className="mt-5 bg-blue-600 text-white px-6 py-2 rounded-lg"
//             >
//             Add to Cart
//             </button>
//         ) : (
//             <p className="text-red-500 mt-4 font-semibold">Sold</p>
//         )}

//         </div>
//     );
//     }

// export default ProductDetails;


import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";
import { useAuth } from "../context/AuthContext";
import { getUserCart, saveUserCart } from "../firebase/cartService";
import { ShoppingCart } from "lucide-react";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const { user } = useAuth();

  useEffect(() => {
    const fetchProduct = async () => {
      const ref = doc(db, "products", id);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setProducts({ id: snap.id, ...snap.data() });
      }
      setLoading(false);
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto p-6 animate-pulse">
        <div className="h-80 bg-gray-200 rounded-lg" />
        <div className="h-6 bg-gray-200 mt-4 w-1/2 rounded" />
        <div className="h-4 bg-gray-200 mt-3 w-3/4 rounded" />
      </div>
    );
  }

  if (!product) return <p className="p-6">Product not found</p>;

  const handleAddToCart = async () => {
    if (!user) {
      alert("Login first");
      return;
    }

    const cleanProduct = { ...product, qty: 1 };
    dispatch(addToCart(cleanProduct));

    const existingItems = await getUserCart(user.uid);
    const found = existingItems.find(i => i.id === cleanProduct.id);

    let updatedItems;
    if (found) {
      updatedItems = existingItems.map(i =>
        i.id === cleanProduct.id ? { ...i, qty: i.qty + 1 } : i
      );
    } else {
      updatedItems = [...existingItems, cleanProduct];
    }

    await saveUserCart(user.uid, updatedItems);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">

      {/* IMAGE SECTION */}
      <div className="bg-white border rounded-xl p-4 shadow-sm">
        <img
          src={product.image || "/no-image.png"}
          alt={product.title}
          className="w-full h-[420px] object-cover rounded-lg"
        />

        {product.sold && (
          <div className="mt-4 bg-red-100 text-red-600 px-4 py-2 rounded-lg font-semibold text-center">
            This item has been sold
          </div>
        )}
      </div>

      {/* INFO SECTION */}
      <div className="flex flex-col gap-4">

        <h1 className="text-3xl font-bold text-gray-900">
          {product.title}
        </h1>

        <p className="text-3xl font-bold text-blue-600">
          ₹ {product.price}
        </p>

        <hr />

        <div>
          <h3 className="font-semibold mb-2 text-gray-800">
            Description
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* ACTION CARD */}
        <div className="mt-6 bg-white border rounded-xl p-6 shadow-sm">

          <button
            onClick={handleAddToCart}
            disabled={product.sold}
            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition
              ${
                product.sold
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
          >
            <ShoppingCart size={20} />
            {product.sold ? "Sold Out" : "Add to Cart"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default ProductDetails;


