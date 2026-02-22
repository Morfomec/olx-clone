import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";
import { useAuth } from "../context/AuthContext";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useAuth();

  const cartItems = useSelector(state => state.cart.items);
  const inCart = cartItems.some(item => item.id === product.id);
  const handleAddToCart = (e) => {
    e.stopPropagation(); // prevent card click navigation

    if (!user) {
      alert("Login to add to cart");
      return;
    }

    if (product.sold) return;

    dispatch(addToCart({ ...product, qty: 1 }));
  };

  return (
    <div
      onClick={() => !product.sold && navigate(`/product/${product.id}`)}
      className="bg-white rounded-lg border overflow-hidden hover:shadow-md transition cursor-pointer relative"
    >

      {/* SOLD OVERLAY */}
      {product.sold && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
          <span className="text-white text-xl font-bold tracking-widest">
            SOLD
          </span>
        </div>
      )}

      {/* IMAGE */}
      <div className="relative w-full aspect-[4/3] bg-gray-200 overflow-hidden">
        <img
          src={product.image || "/no-image.png"}
          alt={product.title}
          className="w-full h-full object-cover"
        />

        {/* HEART BUTTON */}
        {!product.sold && (
          <button
          onClick={handleAddToCart}
          className="absolute top-2 right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow"
        >
          <Heart
            size={18}
            className={inCart ? "text-red-500 fill-red-500" : "text-gray-500"}
          />
        </button>
        )}
      </div>

      {/* BODY */}
      <div className="p-3">
        <h2 className="text-lg font-bold">₹ {product.price}</h2>
        <p className="text-sm text-gray-600 line-clamp-2">
          {product.title}
        </p>
      </div>

    </div>
  );
}

export default ProductCard;