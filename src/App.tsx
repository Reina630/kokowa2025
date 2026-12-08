import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import LutteursPage from "./pages/LutteursPage";
import LiveScorePage from "./pages/LiveScorePage";
import PronosticsPage from "./pages/PronosticsPage";
import ChroniquesPage from "./pages/ChroniquesPage";
import ActualitesPage from "./pages/ActualitesPage";
import FAQPage from "./pages/FAQPage";
import RejoindrePage from "./pages/RejoindrePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/lutteurs" element={<LutteursPage />} />
          <Route path="/pronostics" element={<LiveScorePage />} />
          <Route path="/live-score" element={<LiveScorePage />} />
          <Route path="/chroniques" element={<ChroniquesPage />} />
          <Route path="/actualites" element={<ActualitesPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/rejoindre" element={<RejoindrePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </HashRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
