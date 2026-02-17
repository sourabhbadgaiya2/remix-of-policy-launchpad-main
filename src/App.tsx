import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WorkflowNav } from "@/components/layout/WorkflowNav";
import Index from "./pages/Index";
import RiskReviewCommercial from "./pages/RiskReviewCommercial";
import PolicyIssuance from "./pages/PolicyIssuance";
import NotFound from "./pages/NotFound";
import Agent from "./components/Agent";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Agent />
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <WorkflowNav />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/risk-review" element={<RiskReviewCommercial />} />
            <Route path="/policy-issuance" element={<PolicyIssuance />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
