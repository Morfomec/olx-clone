import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import ProductCard from "../components/ProductCard";

function Products() {

    const [products, setProducts] = useState([]);


        
    useEffect(() => {
        const fetchProducts = async () => {
            const snapshot = await getDocs(collection(db, "products"));

            const items = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) 
            
            // .filter(product => !product.sold)

            ;
            setProducts(items);
        };

        fetchProducts();
    }, []);

    return (
    <div className="w-full min-h-screen bg-gray-100 px-4 sm:px-8 lg:px-16 py-6">

    <h2 className="text-2xl font-semibold mb-6">
        Fresh recommendations
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map(product => (
        <ProductCard key={product.id} product={product} />
        ))}
    </div>

    </div>
    );

    // return (
    //     <div>
    //         <h2>All Products</h2>

    //         {products.map((product) => (
    //             <div key={product.id}>
    //                 <img src={product.image || null} width="120" alt={product.title} />
    //                 <h3>{product.title}</h3>
    //                 <p>₹ {product.price}</p>

    //                 <button onClick={() => dispatch(addToCart(product))}>
    //                     Add to Cart
    //                 </button>

    //             </div>
    //         ))}
    //     </div>
    // );
}


export default Products;