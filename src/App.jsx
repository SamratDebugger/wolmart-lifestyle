import { Route, Routes } from "react-router";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Vendor from "./pages/Vendor";
import Blog from "./pages/Blog";

export default function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/vendor" element={<Vendor />} />
        <Route path="/" element={<Blog />} />
      </Routes>

      <Footer />
    </>
  );
}
