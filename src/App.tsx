import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Hajj from "./pages/Hajj";
import HajjFaq from "./pages/HajjFaq";
import Umrah from "./pages/Umrah";
import Tickets from "./pages/Tickets";
import StudentVisa from "./pages/StudentVisa";
import Tours from "./pages/Tours";
import About from "./pages/About";
import Contact from "./pages/Contact";
import VisaServices from "./pages/VisaService";
import NotFound from "./pages/NotFound";
import Blog from "./pages/Blog";
import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Clients from "./pages/Clients";
import Immigration from "./pages/Immigration";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/hajj" element={<Hajj />} />
          <Route path="/hajj-faq" element={<HajjFaq />} />
          <Route path="/umrah" element={<Umrah />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/student-visa" element={<StudentVisa />} />
          <Route path="/VisaServices" element={<VisaServices />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/immigration" element={<Immigration />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
