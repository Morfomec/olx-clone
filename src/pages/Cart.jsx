// import { useSelector, useDispatch } from "react-redux";
// import { removeFromCart } from "../store/slices/cartSlice";
// import { useNavigate } from "react-router-dom";
// import { getUserCart, saveUserCart } from "../firebase/cartService";


// function Cart() {
//     // const cartItems = useSelector(state => state.cart.items);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     const fullCart = useSelector(state => state.cart);
//     const cartItems = useSelector(state => state.cart.items);

//     console.log("FULL CART:", fullCart);
//     console.log("CART ITEMS:", cartItems);

//     const handleRemove = async (id) => {
//         dispatch(removeFromCart(id));
        
//         const items = await getUserCart(user.uid);
//         const updated = items.filter(item => item.id !== id);

//         await saveUserCart(user.uid, updated);
//     };
    

//     if (!cartItems.length) return <p className="p-6">Cart is empty</p>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">

//       {cartItems.map(item => (
//         <div key={item.id} className="flex justify-between mb-4 border-b pb-3">

//           <div>
//             <h2 className="font-semibold">{item.title}</h2>
//             <p>₹ {item.price}</p>

//             {/* <div className="flex gap-2 mt-2">
//               <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
//               <span>{item.qty}</span>
//               <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
//             </div> */}
//           </div>

//           <button
//             onClick={() => dispatch(removeFromCart(item.id))}
//             className="text-red-500"
//           >
//             Remove
//           </button>

//         </div>
//       ))}

//       <button
//         onClick={() => navigate("/checkout")}
//         className="bg-green-600 text-white px-6 py-2 rounded-lg"
//       >
//         Proceed to Checkout
//       </button>

//     </div>
//   );
// }

// export default Cart;

import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../store/slices/cartSlice";
import { useNavigate } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { saveUserCart } from "../firebase/cartService";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();

  const cartItems = useSelector(state => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  // EMPTY CART UI
  if (!cartItems.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-gray-500">
        <ShoppingBag size={80} className="mb-4 text-gray-300" />
        <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          Browse Products
        </button>
      </div>
    );
  }

  const handleRemove = async (id) => {
    const updated = cartItems.filter(item => item.id !== id);

    dispatch(removeFromCart(id));

    if (user) {
        await saveUserCart(user.uid, updated);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">

      {/* LEFT — CART ITEMS */}
      <div className="md:col-span-2 space-y-4">

        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

        {cartItems.map(item => (
          <div
            key={item.id}
            className="flex gap-4 bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
          >
            {/* IMAGE */}
            <img
              src={item.image || "/no-image.png"}
              className="w-28 h-24 object-cover rounded-lg"
              alt={item.title}
            />

            {/* INFO */}
            <div className="flex flex-col flex-grow">
              <h2 className="font-semibold text-lg">{item.title}</h2>
              <p className="text-gray-500 text-sm line-clamp-2">
                {item.description}
              </p>

              <div className="mt-auto flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900">
                  ₹ {item.price}
                </span>

                <button
                  onClick={() => handleRemove(item.id)}
                  className="flex items-center gap-1 text-red-500 hover:text-red-600"
                >
                  <Trash2 size={18} />
                  Remove
                </button>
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
          onClick={() => navigate("/checkout")}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
        >
          Proceed to Checkout
        </button>

      </div>

    </div>
  );
}

export default Cart;
