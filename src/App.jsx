import { Route, Routes } from "react-router-dom";
import { CheckoutLayout, MainLayout, ScrollToTop } from "./components/Layouts";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Journal from "./pages/Journal";
import TrackOrder from "./pages/TrackOrder";
import Help from "./pages/Help";

// কোন ঠিকানায় কোন পেজ দেখাবে — এখানে ঠিক করা
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/help" element={<Help />} />
        </Route>

        <Route element={<CheckoutLayout />}>
          <Route path="/checkout" element={<Checkout />} />
        </Route>
      </Routes>
    </>
  );
}
