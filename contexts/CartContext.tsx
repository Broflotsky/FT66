"use client";

import { IProduct } from "@/interfaces/product.interface";
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

interface CartContextProps {
  cartItems: IProduct[]; // ESTADO
  addToCart: (product: IProduct) => void; // Método
  removeFromCart: (productId: number) => void; // Método
  clearCart: () => void; // Método
  getTotal: () => number; // Método
  getIdItems: () => number[]; // Método
  getItemsCount: () => number; // Método
}

const CartContext = createContext<CartContextProps>({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  getTotal: () => 0,
  getIdItems: () => [],
  getItemsCount: () => 0,
});

interface CartProvider {
  children: React.ReactElement;
}

export const CartProvider: React.FC<CartProvider> = ({ children }) => {
  const [cartItems, setCartItems] = useState<IProduct[]>([]);
  const { dataUser } = useAuth();

  useEffect(() => {
    if (cartItems.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const dataFromLocalStorage = localStorage.getItem("cart");
      if (dataFromLocalStorage) {
        setCartItems(JSON.parse(dataFromLocalStorage));
      }
    }
  }, []);

  const addToCart = (product: IProduct) => {
    // 1 - PARA AGREGAR AL CARRO DE COMPRAR ¡DEBO! ESTAR LOGUEADO.
    // 2- NO PUEDO AGREGAR VARIOS PRODUCTOS DEL MISMO TIPO
    if (!dataUser) {
      alert(
        "¡Debes iniciar sesión para poder agregar items al carro de compras!"
      );
      return;
    }
    const productoExiste = cartItems.some((item) => item.id === product.id);
    if (productoExiste) {
      alert("Ojo ahí, solo una unidad por persona, como en pandemia.");
      return;
    }
    setCartItems((prevItems) => [...prevItems, product]);
  };

  const removeFromCart = (productId: number) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  const clearCart = () => {
    setCartItems([]);
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.removeItem("cart");
    }
  };

  const getTotal = () => {
    return cartItems.reduce((total, item) => total + item.price, 0);
  };

  const getIdItems = () => {
    return cartItems.map((item) => item.id);
  };

  const getItemsCount = () => {
    return cartItems.length;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        getTotal,
        getIdItems,
        getItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
