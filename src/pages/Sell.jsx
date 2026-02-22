// import { useForm } from "react-hook-form";
// // import { useDispatch } from "react-redux";
// // import { addProduct } from "../store/slices/productSlice";
// // import { v4 as uuidv4 } from "uuid";

// import { addDoc, collection, serverTimestamp, doc, getDoc, updateDoc } from "firebase/firestore";
// import { db } from "../firebase/firebase";
// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";



// function Sell() {
//     // const dispatch = useDispatch();
//     const { id } = useParams();
//     const navigate = useNavigate();

//     const [isEdit, setIsEdit] = useState(false);
//     const [preview, setPreview] = useState(null);
//     const [loading, setLoading] = useState(false);


//     const {
//         register,
//         handleSubmit,
//         reset,
//         setValue,
//         formState: { errors },
//     } = useForm();



//     const CLOUD_NAME = "defrohr5n";
//     const UPLOAD_PRESET = "krh7lvvc";

//     useEffect(() => {
//         if (!id) return;

//         const loadProduct = async () => {
//         const ref = doc(db, "products", id);
//         const snap = await getDoc(ref);

//         if (snap.exists()) {
//             const data = snap.data();

//             setValue("title", data.title);
//             setValue("price", data.price);
//             setValue("description", data.description);
//             setPreview(data.image);

//             setIsEdit(true);
//         }
//         };

//         loadProduct();
//     }, [id, setValue]);

//     // ✅ SUBMIT
//     const onSubmit = async (data) => {
//         try {
//         setLoading(true);

//         let imageUrl = preview;

//         // upload new image if selected
//         if (data.image?.[0]) {
//             const formData = new FormData();
//             formData.append("file", data.image[0]);
//             formData.append("upload_preset", UPLOAD_PRESET);

//             const response = await fetch(
//             `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
//             { method: "POST", body: formData }
//             );

//             const imageData = await response.json();
//             imageUrl = imageData.secure_url;
//         }

//         if (isEdit) {
//             // UPDATE
//             await updateDoc(doc(db, "products", id), {
//             title: data.title,
//             price: data.price,
//             description: data.description,
//             image: imageUrl,
//             updatedAt: serverTimestamp()
//             });

//             alert("Product updated ✅");
//         } else {
//             // CREATE
//             await addDoc(collection(db, "products"), {
//             title: data.title,
//             price: data.price,
//             description: data.description,
//             image: imageUrl,
//             sold: false,
//             createdAt: serverTimestamp()
//             });

//             alert("Product created ✅");
//         }

//         navigate("/");

//         } catch (err) {
//         alert(err.message);
//         } finally {
//         setLoading(false);
//         }
//     };

//     return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-lg">

//         <h2 className="text-2xl font-bold text-center mb-6">
//           Sell Your Product
//         </h2>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

//           {/* TITLE */}
//           <div>
//             <label className="text-sm font-medium">Title</label>
//             <input
//               {...register("title", { required: "Title required" })}
//               className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               placeholder="Product title"
//             />
//             {errors.title && (
//               <p className="text-red-500 text-sm">{errors.title.message}</p>
//             )}
//           </div>

//           {/* PRICE */}
//           <div>
//             <label className="text-sm font-medium">Price</label>
//             <input
//               type="number"
//               {...register("price", {
//                 required: "Price required",
//                 min: { value: 1, message: "Minimum price is 1" },
//               })}
//               className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               placeholder="Enter price"
//             />
//             {errors.price && (
//               <p className="text-red-500 text-sm">{errors.price.message}</p>
//             )}
//           </div>

//           {/* DESCRIPTION */}
//           <div>
//             <label className="text-sm font-medium">Description</label>
//             <textarea
//               {...register("description", { required: "Description required" })}
//               className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               rows="4"
//               placeholder="Describe your product"
//             />
//             {errors.description && (
//               <p className="text-red-500 text-sm">
//                 {errors.description.message}
//               </p>
//             )}
//           </div>

//           {/* IMAGE */}
//           <div>
//             <label className="text-sm font-medium">Product Image</label>

//             <input
//               type="file"
//               accept="image/*"
//               {...register("image", { required: "Image required" })}
//               onChange={(e) => {
//                 const file = e.target.files[0];
//                 if (file) setPreview(URL.createObjectURL(file));
//               }}
//               className="mt-1"
//             />

//             {errors.image && (
//               <p className="text-red-500 text-sm">{errors.image.message}</p>
//             )}

//             {preview && (
//               <img
//                 src={preview}
//                 alt="preview"
//                 className="mt-3 w-full h-48 object-cover rounded-lg"
//               />
//             )}
//           </div>

//           {/* BUTTON */}
//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-2 rounded-lg font-semibold text-white transition
//               ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
//           >
//             {loading ? "Uploading..." : "Post Product"}
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// }

// export default Sell;




import { useForm } from "react-hook-form";
import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  getDoc,
  updateDoc
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Sell() {

  const { id } = useParams(); // 👈 edit mode if exists
  const navigate = useNavigate();
  const { user } = useAuth();

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm();

  const CLOUD_NAME = "defrohr5n";
  const UPLOAD_PRESET = "krh7lvvc";

  // LOAD PRODUCT IF EDITING
  useEffect(() => {
    if (!id) return;

    const loadProduct = async () => {
      const ref = doc(db, "products", id);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const data = snap.data();

        setValue("title", data.title);
        setValue("price", data.price);
        setValue("description", data.description);
        setPreview(data.image);

        setIsEdit(true);
      }
    };

    loadProduct();
  }, [id, setValue]);



  // SUBMIT
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      let imageUrl = preview;

      // upload new image if selected
      if (data.image?.[0]) {
        const formData = new FormData();
        formData.append("file", data.image[0]);
        formData.append("upload_preset", UPLOAD_PRESET);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
          { method: "POST", body: formData }
        );

        const imageData = await response.json();
        imageUrl = imageData.secure_url;
      }

      if (isEdit) {
        // UPDATE
        await updateDoc(doc(db, "products", id), {
          title: data.title,
          price: data.price,
          description: data.description,
          image: imageUrl,
          updatedAt: serverTimestamp()
        });

        alert("Product updated");
      } else {
        // CREATE

        if (!user) {
            return <p className="p-6">Login required to sell</p>;
        }
        
        await addDoc(collection(db, "products"), {
          title: data.title,
          price: data.price,
          description: data.description,
          image: imageUrl,
          sellerId: user.uid,
          sold: false,
          createdAt: serverTimestamp()
        });

        alert("Product created");
      }

      navigate("/");

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold text-center mb-6">
          {isEdit ? "Edit Product" : "Sell Your Product"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <input
            {...register("title", { required: "Title required" })}
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Product title"
          />
          {errors.title && <p className="text-red-500">{errors.title.message}</p>}

          <input
            type="number"
            {...register("price", { required: "Price required" })}
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Price"
          />

          <textarea
            {...register("description", { required: "Description required" })}
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Description"
          />

          <input
            type="file"
            accept="image/*"
            {...register("image")}
            onChange={(e) => {
              if (e.target.files[0]) {
                setPreview(URL.createObjectURL(e.target.files[0]));
              }
            }}
          />

          {preview && (
            <img src={preview} className="w-full h-48 object-cover rounded-lg" />
          )}

          <button
            disabled={loading}
            className="w-full py-2 bg-blue-600 text-white rounded-lg"
          >
            {loading
              ? "Saving..."
              : isEdit
              ? "Update Product"
              : "Post Product"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Sell;