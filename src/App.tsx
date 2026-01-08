
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/hooks/use-theme";
import BiasBuster from "./pages/Index";
import NotFound from "./pages/NotFound";
import Landing from "./pages/Landing";
import Tool from "./pages/Tool";
import Features from "./pages/Features";
import Impact from "./pages/Impact";
import Contact from "./pages/Contact";

const App = () => (
  <ThemeProvider>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/tool" element={<Tool />} />
          <Route path="/features" element={<Features />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </ThemeProvider>
);

export default App;
