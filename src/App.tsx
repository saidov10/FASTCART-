import React, { createContext, useContext, useState } from 'react'
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom'
import { Layout, Home, Account, Cart, Checkout, Contact, Detail, Login, SignUp, Wishlist, AllProducts, About } from './router/router'
import { Toaster } from './components/ui/sonner'
import NotFound from './Pages/NotFound'

interface AuthContextType {
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return !!localStorage.getItem('store_token');
  });

  const login = (token: string) => {
    localStorage.setItem('store_token', token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('store_token');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default function App() {
  const router = createBrowserRouter([
    {
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/contact", element: <Contact /> },
        
        { path: "/product/:id", element: <Detail /> },
        
        { path: "/login", element: <Login /> },
        { path: "/signup", element: <SignUp /> },
        { path: "/allproducts", element: <AllProducts /> },
        { path: "/about", element: <About /> },

        {
          element: <ProtectedRoute />,
          children: [
            { path: "/account", element: <Account /> },
            { path: "/checkout", element: <Checkout /> },
            { path: "/cart", element: <Cart /> },
            { path: "/wishlist", element: <Wishlist /> },
          ] 
        },

        { path: "*", element: <NotFound /> }
      ]
    }
  ])

  return (
    <AuthProvider>
      <Toaster position="top-center" richColors />
      <RouterProvider router={router} />
    </AuthProvider>
  )
}