import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AppProvider } from "@/store/appStore";

import Index from "./pages/Index";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import GeneratingPlanPage from "./pages/GeneratingPlanPage";
import Dashboard from "./pages/Dashboard";
import Workout from "./pages/Workout";
import NotFound from "./pages/NotFound";
import Plan from "./pages/Plan";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AppProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />

            {/* Onboarding flow */}
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/generating-plan" element={<GeneratingPlanPage />} />

            {/* App */}
            <Route path="/app/dashboard" element={<Dashboard />} />
            <Route path="/app/plan" element={<Plan />} />
            <Route path="/app/workout/:dayId" element={<Workout />} />

            {/* 404 — keep last */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;