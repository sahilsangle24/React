import { Routes, Route } from "react-router-dom";

import App from "../App";
import HomePage from "../pages/HomePage";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Products from "../pages/products/Products";
import Men from "../pages/products/Men";
import Women from "../pages/products/Women";
import Kids from "../pages/products/Kids";
import SingleProduct from "../components/SingleProduct";

function RouterData() {
  return (
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="products" element={<Products />} />
      </Route>
      <Route path="products" element={<Products />}>
        <Route path="men" element={<Men />} />
        <Route path="women" element={<Women />} />
        <Route path="kids" element={<Kids />} />
      </Route>
      <Route path="singleProduct/:id" element={<SingleProduct />} />
    </Routes>
  );
}

export default RouterData;
