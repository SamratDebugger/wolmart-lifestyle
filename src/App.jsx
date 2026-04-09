import { Route, Routes } from "react-router";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Vendor from "./pages/Vendor";
import Blog from "./pages/Blog";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import NotFound from "./pages/NotFound";
import Dock from "./components/Dock";

export default function App() {
  return (
    <>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/vendor" element={<Vendor />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Dock />
    </>
  );
}
