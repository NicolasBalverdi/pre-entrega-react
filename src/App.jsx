import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import CartView from './components/CartView';
import Gestion from './components/Gestion';
import Login from './components/Login';
import RutaProtegida from './components/RutaProtegida';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<ItemListContainer />} />            
              <Route path="productos" element={<ItemListContainer />} />           
              <Route path="producto/:id" element={<ItemDetailContainer />} />            
              <Route path="carrito" element={<CartView />} />
              <Route path="login" element={<Login />} />
              <Route path="gestion" element={<RutaProtegida><Gestion /></RutaProtegida>}/>
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;