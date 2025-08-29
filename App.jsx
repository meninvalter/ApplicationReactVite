import { useState } from "react";
import { ErrorBoundary } from "./ErrorBoundary";
import ProductList from "./ProductList";
import ProductForm from "./ProductForm";
import Login from "./Login";
import { logout } from "./AuthService";
import '@fortawesome/fontawesome-free/css/all.min.css';

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    logout();
    setIsAuthenticated(false);
  };

  return (
    <ErrorBoundary>
      <ToastContainer position="top-right" autoClose={5000} theme="colored" />

      {isAuthenticated ? (
        <div>
          <button onClick={handleLogout} className="cancel">
            <i className="fas fa-sign-out-alt"></i> Sair
          </button>
          <ProductForm onSaved={() => window.location.reload()} />
          <ProductList />
        </div>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </ErrorBoundary>
  );
}
