import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (producto, cantidad) => {
    const itemInCart = cart.find((item) => item.id === producto.id);

    if (itemInCart) {
      setCart(
        cart.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        )
      );
    } else {
      setCart([...cart, { ...producto, cantidad }]);
    }
  };
  
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCantidadActual = (id) => {
    const item = cart.find((prod) => prod.id === id);
    return item ? item.cantidad : 0;
  };

  const cartQuantity = cart.reduce((acc, prod) => acc + prod.cantidad, 0);
  const cartTotal = cart.reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        getCantidadActual,
        cartQuantity,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};