import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import CartView from './components/CartView';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {}
          <Route path="/" element={<Layout />}>
            {}
            <Route index element={<ItemListContainer />} />
            {}
            <Route path="productos" element={<ItemListContainer />} />
            {}
            <Route path="producto/:id" element={<ItemDetailContainer />} />
            {}
            <Route path="carrito" element={<CartView />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;