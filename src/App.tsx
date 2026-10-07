import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Index from "./pages/Index.tsx";
import { WorkIndexPage } from "./pages/WorkIndexPage.tsx";
import { ProjectDetailPage } from "./pages/ProjectDetailPage.tsx";
import { ArenaIndexPage } from "./pages/ArenaIndexPage.tsx";
import { HackathonDetailPage } from "./pages/HackathonDetailPage.tsx";
import { CodingPage } from "./pages/CodingPage.tsx";
import { SkillsSystemPage } from "./pages/SkillsSystemPage.tsx";
import { JourneyPage } from "./pages/JourneyPage.tsx";
import { CredentialsPage } from "./pages/CredentialsPage.tsx";
import { OpenSourcePage } from "./pages/OpenSourcePage.tsx";
import { AboutPage } from "./pages/AboutPage.tsx";
import { ContactPage } from "./pages/ContactPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Home Route */}
          <Route path="/" element={<Index />} />

          {/* Dedicated Multi-Page Routes */}
          <Route path="/work" element={<WorkIndexPage />} />
          <Route path="/work/:projectId" element={<ProjectDetailPage />} />
          
          <Route path="/arena" element={<ArenaIndexPage />} />
          <Route path="/arena/:hackathonId" element={<HackathonDetailPage />} />
          
          <Route path="/coding" element={<CodingPage />} />
          <Route path="/skills" element={<SkillsSystemPage />} />
          <Route path="/journey" element={<JourneyPage />} />
          <Route path="/credentials" element={<CredentialsPage />} />
          <Route path="/open-source" element={<OpenSourcePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Catch-all 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
