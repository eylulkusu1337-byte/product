import { Route, Routes } from "react-router-dom";
import Layout from "./assets/layout";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import ProductsPage from "./pages/ProductsPage";
import AboutPage from "./pages/AboutPage";


function App() {
  return (
    <div className="p-2">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/home" element={<HomePage />} />
          <Route index element={<HomePage />} />
          <Route path="/about"    element={<AboutPage />} />
          <Route path="/product/:id"    element={<ProductPage />} />
          <Route path="/product"    element={<ProductsPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;

