import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Lazy load admin components - only loaded when accessing admin routes
// QueryClientProvider is now inside AdminRoutes for better code splitting
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminRoutes = lazy(() => import("./components/admin/AdminRoutes"));

// Case pages - lazy loaded
const CaseOndeIr = lazy(() => import("./pages/cases/OndeIr"));
const CaseMais60 = lazy(() => import("./pages/cases/Mais60Saude"));
const CaseHorizontesHub = lazy(() => import("./pages/cases/AtendimentoHorizontesHub"));
const CaseOndeIrDigital = lazy(() => import("./pages/cases/OndeIrDigital"));
const CaseCopilotosSol = lazy(() => import("./pages/cases/CopilotosSol"));
const CaseCopilotoAtendimento = lazy(() => import("./pages/cases/CopilotoAtendimento"));
const CaseAutomacaoFinanceira = lazy(() => import("./pages/cases/AutomacaoFinanceira"));


const App = () => (
  <LanguageProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes - no auth or query overhead */}
          <Route path="/" element={<Index />} />
          <Route
            path="/cases/onde-ir"
            element={
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <CaseOndeIr />
              </Suspense>
            }
          />
          <Route
            path="/cases/onde-ir-digital"
            element={
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <CaseOndeIrDigital />
              </Suspense>
            }
          />
          <Route
            path="/cases/copilotos-sol"
            element={
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <CaseCopilotosSol />
              </Suspense>
            }
          />
          <Route
            path="/cases/copiloto-atendimento"
            element={
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <CaseCopilotoAtendimento />
              </Suspense>
            }
          />
          <Route
            path="/cases/automacao-financeira"
            element={
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <CaseAutomacaoFinanceira />
              </Suspense>
            }
          />
          <Route
            path="/cases/mais-60-saude"
            element={
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <CaseMais60 />
              </Suspense>
            }
          />
          <Route
            path="/cases/atendimento-horizontes-hub"
            element={
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <CaseHorizontesHub />
              </Suspense>
            }
          />

          
          {/* Admin routes - lazy loaded with auth and QueryClientProvider */}
          <Route 
            path="/admin/login" 
            element={
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <AdminLogin />
              </Suspense>
            } 
          />
          <Route 
            path="/admin/*" 
            element={
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <AdminRoutes />
              </Suspense>
            } 
          />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </LanguageProvider>
);

export default App;
