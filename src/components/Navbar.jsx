import { Search, Heart, MessageCircle, Bell, MapPin, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import  { useSelector } from "react-redux";

import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";


function Navbar() {
    const navigate = useNavigate();

    const auth = getAuth();
    const [user, setUser] = useState(null);
    const cartCount = useSelector(state => state.cart.items.length);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    const handelLogout = async () => {
        try {
            await signOut(auth);
        } catch (err) {
            console.log(err.message);
        }
    };

  return (
    <div className="bg-white border-b shadow-sm sticky top-0 z-50 w-full">

      <div className="w-full px-4 md:px-10 py-2 flex items-center gap-4">


        <div 
            onClick={() => navigate("/")}
            className="text-2xl font-bold text-blue-600 cursor-pointer"
        >
          OLX
        </div>

        <div className="flex items-center gap-2 border rounded-full px-4 py-2 text-sm bg-gray-50 cursor-pointer">
          <MapPin size={16} />
          <span>Kozhikode</span>
        </div>


        <div className="flex flex-1">
          <input
            type="text"
            placeholder='Search "Mobiles"'
            className="w-full border rounded-l-full px-4 py-2 focus:outline-none"
          />

          <button className="bg-blue-600 text-white px-4 rounded-r-full">
            <Search size={20} />
          </button>
        </div>


        <div className="flex items-center gap-5 text-gray-700">

          { !user ? (
            <button 
                onClick={() => navigate("/login")}
                className="px-5 py-2 rounded-full bg-blue-500 text-white font-semibold"
            >
                Login    
            </button>
          ) :(
            <>

                <div
                    onClick={() => navigate("/cart")}
                    className="relative flex flex-col items-center text-xs cursor-pointer"
                >
                    <ShoppingCart size={22} />
                    {cartCount > 0 && (
                    <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] px-1.5 rounded-full">
                        {cartCount}
                    </span>
                    )}
                    Cart
                </div>
                
                <button
                    onClick={() => navigate("/my-listings")}
                    className="px-4 py-2 bg-gray-200 rounded-full text-sm"
                    >
                    My Listings
                </button>
                
                <div className="flex flex-col items-center text-xs">
                    <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold">
                        {user.email?.charAt(0).toUpperCase()}
                    </div>
                    {/* <span className="text-[10px">{user.email}</span> */}
                </div>

                <button
                    onClick={handelLogout}
                    className="px-4 py-2 rounded-full bg-red-500 text-white text-sm"
                >
                    Logout
                </button>
            </>
          )}

            

          <button 
            onClick={() => navigate("/sell")}
            className="relative px-6 py-2 rounded-full font-semibold bg-white"
          >
            <span className="absolute inset-0 rounded-full border-4 border-yellow-400"></span>
            <span className="absolute inset-0 rounded-full border-4 border-blue-500 translate-x-1 translate-y-1"></span>
            <span className="relative text-black font-bold">+ SELL</span>
          </button>

        </div>

      </div>

    </div>
  );
}

export default Navbar;