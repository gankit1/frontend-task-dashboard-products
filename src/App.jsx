import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import Navbar from "./components/common/Navbar/Navbar";
import UserDashboard from "./pages/UserDashboard/UserDashboard";
import EcommercePage from "./pages/EcommercePage/EcommercePage";
import ProductDetailPage from "./pages/ProductDetailPage/ProductDetailPage";

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/users" element={<UserDashboard />} />
            <Route path="/products" element={<EcommercePage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/" element={<Navigate to="/users" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
