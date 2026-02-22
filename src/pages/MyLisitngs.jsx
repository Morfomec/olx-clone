import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/firebase";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";


function MyListings() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if  (!user) return;

        const loadProduct = async () => {
            const q = query(
                collection(db, "products"),
                where("sellerId", "==", user.uid)
            );
            const snap = await getDocs(q);
            const items = snap.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            setProducts(items);
            setLoading(false);
        };
        loadProduct();
    }, [user]);

    // to delete products

    const handleDelete = async (id) => {
        const ConfirmDelete = confirm("Delete this product?");
        if (!ConfirmDelete) return;

        await deleteDoc(doc(db, "products", id));

        setProducts(prev => prev.filter(p => p.id !== id));
    };

    if (!user) return <p className="p-6">Login required</p>; 
    if (loading) return <p className="p-6">Loading...</p>;
    if (!products.length) return <p className="p-6">No listings yet</p>;

      return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">My Listings</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {products.map(product => (
          <div
            key={product.id}
            className="border rounded-xl p-4 shadow hover:shadow-lg transition"
          >
            {product.image && (
              <img
                src={product.image}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
            )}

            <h2 className="font-semibold text-lg">{product.title}</h2>
            <p className="text-gray-600">₹ {product.price}</p>

            {product.sold && (
              <p className="text-red-500 font-semibold mt-1">Sold</p>
            )}

            <div className="flex gap-2 mt-4">

              <button
                onClick={() => navigate(`/product/${product.id}`)}
                className="px-3 py-1 bg-gray-200 rounded"
              >
                View
              </button>

              <button
                onClick={() => navigate(`/sell/${product.id}`)}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(product.id)}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default MyListings;