// import { useSelector, useDispatch } from "react-redux";
// import { clearCart } from "../store/slices/cartSlice";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// import { markProductSold } from "../firebase/productService";
// import { clearUserCart } from "../firebase/cartService";

// function Checkout() {
//   const cartItems = useSelector(state => state.cart.items);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { user } = useAuth();

//   const total = cartItems.reduce((sum, item) => sum + Number(item.price), 0);

//   const handleCheckout = async () => {
//     if (!user) return alert("Login required");

//     try {
 
//       for (const item of cartItems) {
//         await markProductSold(item.id);
//       }

    
//       await clearUserCart(user.uid);


//       dispatch(clearCart());

//       alert("Purchase successful 🎉");
//       navigate("/");

//     } catch (err) {
//       console.error(err);
//       alert("Checkout failed");
//     }
//   };

//   if (!cartItems.length) return <p className="p-6">Nothing to checkout</p>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">

//       <h1 className="text-2xl font-bold mb-6">Checkout</h1>

//       {cartItems.map(item => (
//         <div key={item.id} className="flex justify-between border-b py-3">
//           <span>{item.title}</span>
//           <span>₹ {item.price}</span>
//         </div>
//       ))}

//       <div className="mt-6 text-xl font-semibold">
//         Total: ₹ {total}
//       </div>

//       <button
//         onClick={handleCheckout}
//         className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
//       >
//         Confirm Purchase
//       </button>

//     </div>
//   );
// }

// export default Checkout;

import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../store/slices/cartSlice";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import { markProductSold } from "../firebase/productService";
import { clearUserCart } from "../firebase/cartService";
import { CreditCard, ShoppingBag } from "lucide-react";
import { useState } from "react";

function Checkout() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [processing, setProcessing] = useState(false);

  const total = cartItems.reduce((sum, item) => sum + Number(item.price), 0);

  const handleCheckout = async () => {
    if (!user) return alert("Login required");

    try {
      setProcessing(true);

      for (const item of cartItems) {
        await markProductSold(item.id);
      }

      await clearUserCart(user.uid);
      dispatch(clearCart());

      alert("Purchase successful 🎉");
      navigate("/");

    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    } finally {
      setProcessing(false);
    }
  };

  // EMPTY CHECKOUT
  if (!cartItems.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-gray-500">
        <ShoppingBag size={80} className="mb-4 text-gray-300" />
        <h2 className="text-xl font-semibold mb-2">Nothing to checkout</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">

      {/* LEFT — ITEMS */}
      <div className="md:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold mb-4">Checkout</h1>

        {cartItems.map(item => (
          <div
            key={item.id}
            className="flex gap-4 bg-white border rounded-xl p-4 shadow-sm"
          >
            <img
              src={item.image || "/no-image.png"}
              className="w-28 h-24 object-cover rounded-lg"
              alt={item.title}
            />

            <div className="flex flex-col flex-grow">
              <h2 className="font-semibold text-lg">{item.title}</h2>
              <p className="text-gray-500 text-sm line-clamp-2">
                {item.description}
              </p>

              <div className="mt-auto text-lg font-bold">
                ₹ {item.price}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT — SUMMARY */}
      <div className="bg-white border rounded-xl p-6 shadow-sm h-fit sticky top-24">

        <h2 className="text-xl font-bold mb-4">Order Summary</h2>

        <div className="flex justify-between text-gray-600 mb-2">
          <span>Items</span>
          <span>{cartItems.length}</span>
        </div>

        <div className="flex justify-between text-gray-600 mb-4">
          <span>Subtotal</span>
          <span>₹ {total}</span>
        </div>

        <hr className="my-4" />

        <div className="flex justify-between text-lg font-bold mb-6">
          <span>Total</span>
          <span>₹ {total}</span>
        </div>

        <button
          onClick={handleCheckout}
          disabled={processing}
          className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition
            ${processing
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 text-white"}
          `}
        >
          <CreditCard size={20} />
          {processing ? "Processing..." : "Confirm Purchase"}
        </button>

      </div>
    </div>
  );
}

export default Checkout;