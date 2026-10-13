import { createContext, useState } from 'react';
export const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const addToCart = (producto, cantidad) => {
    const itemInCart = cart.find(item => item.id === producto.id);
    
    if (itemInCart) {
      const updatedCart = cart.map(item =>
        item.id === producto.id 
          ? { ...item, cantidad: item.cantidad + cantidad }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...producto, cantidad }]);
    }
  };
  const cartQuantity = cart.reduce((acc, prod) => acc + prod.cantidad, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, cartQuantity }}>
      {children}
    </CartContext.Provider>
  );
};