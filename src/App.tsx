import "bootstrap/dist/css/bootstrap.min.css";

import { BrowserRouter, Route, Routes } from "react-router-dom";

import VuongPortfolio from "./pages/VuongPortfolio";
import Dekon from "./pages/DEKON/Dekon";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/chevuong" element={<VuongPortfolio />} />

        <Route path="/dekon-vietnam" element={<Dekon />} />

        <Route path="/fresher-backend-developer" element={<Dekon />} />

        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}