import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CaseStudies from "./pages/CaseStudies";
import AboutUs from "./pages/AboutUs";
import OurServices from "./pages/OurServices";
import FacilitiesWeServe from "./pages/FacilitiesWeServe";
import Downloads from "./pages/Downloads";
import Insights from "./pages/Insights";
import JoinOurTeam from "./pages/JoinOurTeam";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/services" element={<OurServices />} />
          <Route path="/facilities-we-serve" element={<FacilitiesWeServe />} />
          <Route path="/resources" element={<Downloads />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/join-our-team" element={<JoinOurTeam />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
