import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Products = lazy(() => import('./pages/Products'));
const AddProduct = lazy(() => import('./pages/AddProduct'));
const EditProduct = lazy(() => import('./pages/EditProduct'));
const Categories = lazy(() => import('./pages/Categories'));
const Services = lazy(() => import('./pages/Services'));
const Enquiries = lazy(() => import('./pages/Enquiries'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const BlogManagement = lazy(() => import('./pages/BlogManagement'));
const WebsiteSettings = lazy(() => import('./pages/WebsiteSettings'));
const AdminProfile = lazy(() => import('./pages/AdminProfile'));

function Loader() {
  return (
    <div className="py-20 flex justify-center">
      <div className="w-8 h-8 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/add" element={<AddProduct />} />
              <Route path="/products/edit/:id" element={<EditProduct />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/services" element={<Services />} />
              <Route path="/enquiries" element={<Enquiries />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/blogs" element={<BlogManagement />} />
              <Route path="/settings" element={<WebsiteSettings />} />
              <Route path="/profile" element={<AdminProfile />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
