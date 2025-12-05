import { Routes, Route } from "react-router-dom";
import SaleCountdown from "./Components/SaleCoundDown";
import ProductsPage from "./Pages/ProductPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SaleCountdown />} />
      <Route path="/products" element={<ProductsPage />} />
    </Routes>
  );
}

export default App;