import { createContext, useContext, useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { current } from "@reduxjs/toolkit";
import { addToCart, clearCart } from "../store/slices/cartSlice";
import { useDispatch } from "react-redux";
import { getUserCart } from "../firebase/cartService";
const Authcontext = createContext();

export const AuthProvider = ({ children }) => {
    const auth = getAuth();
    const dispatch = useDispatch();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
       const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setLoading(false);
       });

       return () => unsubscribe();
    }, [auth]);

    const logout = () => signOut(auth);
    const value = { user, logout };

    useEffect(() => {
        if (!user) return;

        const loadCart = async () => {
            dispatch(clearCart());
            const items = await getUserCart(user.uid);

            items.forEach(item => {
                const cleanItem = {
                    ...item,
                    createdAt: item.createdAt?.toMillis?.() || item.createContext || null
                };

                dispatch(addToCart(cleanItem));
            });
        };

        loadCart();
    }, [user, dispatch]);


    return (
        <Authcontext.Provider value={value}>
            {!loading && children}
        </Authcontext.Provider>
    );
};

export const useAuth = () => useContext(Authcontext);