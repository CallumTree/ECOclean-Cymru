import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Seo } from "@/components/Seo";
import Index from "./pages/Index";
import Services, { ServicesRedirect } from "./pages/Services";
import Quote from "./pages/Quote";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Seo />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/services" element={<ServicesRedirect />} />
      <Route path="/services/:tab" element={<Services />} />
      <Route path="/quote" element={<Quote />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/contact" element={<Navigate to="/quote" replace />} />
      <Route path="/about" element={<Navigate to="/" replace />} />
      <Route path="/faqs" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
