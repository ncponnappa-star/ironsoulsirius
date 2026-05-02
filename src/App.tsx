import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AppProvider } from "@/store/appStore";

import Index from "./pages/Index";
import Programs from "./pages/Programs";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Workout from "./pages/Workout";
import NotFound from "./pages/NotFound";
import Onboarding from "./pages/Onboarding";
import GeneratingPlanPage from "./pages/GeneratingPlanPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AppProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public marketing */}
            <Route path="/" element={<Index />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Login />} />

            {/* Onboarding flow */}
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/generating-plan" element={<GeneratingPlanPage />} />

            {/* App */}
            <Route path="/app/dashboard" element={<Dashboard />} />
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