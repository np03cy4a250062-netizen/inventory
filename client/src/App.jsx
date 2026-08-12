import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

import Login from './pages/Login';
import ProductList from './pages/ProductList';
import ProductView from './pages/ProductView';
import ProductForm from './pages/ProductForm';
import SupplierList from './pages/SupplierList';
import SupplierForm from './pages/SupplierForm';
import UserManagement from './pages/UserManagement';

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/login" element={<Login />} />

          <Route path="/products" element={<ProtectedRoute><ProductList /></ProtectedRoute>} />
          <Route path="/products/new" element={<ProtectedRoute><ProductForm /></ProtectedRoute>} />
          <Route path="/products/:id" element={<ProtectedRoute><ProductView /></ProtectedRoute>} />
          <Route path="/products/:id/edit" element={<ProtectedRoute><ProductForm /></ProtectedRoute>} />

          <Route path="/suppliers" element={<ProtectedRoute><SupplierList /></ProtectedRoute>} />
          <Route path="/suppliers/new" element={<ProtectedRoute><SupplierForm /></ProtectedRoute>} />
          <Route path="/suppliers/:id/edit" element={<ProtectedRoute><SupplierForm /></ProtectedRoute>} />

          <Route path="/users" element={<ProtectedRoute><UserManagement /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </main>
    </AuthProvider>
  );
}
