import { Routes, Route, Navigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { OverviewDashboard } from "@/components/dashboard/OverviewDashboard";
import { WebsiteBuilder } from "@/components/dashboard/WebsiteBuilder";
import { ProjectManagement } from "@/components/dashboard/ProjectManagement";
import { APITestingLab } from "@/components/dashboard/APITestingLab";
import { CodeEditor } from "@/components/dashboard/CodeEditor";
import { ClientPortfolio } from "@/components/dashboard/ClientPortfolio";
import { MobileShowcase } from "@/components/dashboard/MobileShowcase";
import { BusinessIntelligence } from "@/components/dashboard/BusinessIntelligence";
import { DevelopmentTools } from "@/components/dashboard/DevelopmentTools";
import { PerformanceMonitor } from "@/components/dashboard/PerformanceMonitor";
import { SecurityCenter } from "@/components/dashboard/SecurityCenter";
import { TeamCollaboration } from "@/components/dashboard/TeamCollaboration";
import { AIAssistant } from "@/components/dashboard/AIAssistant";
import { Settings } from "@/components/dashboard/Settings";
import { UserProfile } from "@/components/dashboard/UserProfile";
import { useScrollToTop } from "@/hooks/useScrollToTop";

const Index = () => {
  // Auto scroll to top on route change
  useScrollToTop();
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<OverviewDashboard />} />
        <Route path="/website-builder" element={<WebsiteBuilder />} />
        <Route path="/projects" element={<ProjectManagement />} />
        <Route path="/api-testing" element={<APITestingLab />} />
        <Route path="/code-editor" element={<CodeEditor />} />
        <Route path="/portfolio" element={<ClientPortfolio />} />
        <Route path="/mobile-showcase" element={<MobileShowcase />} />
        <Route path="/dev-tools" element={<DevelopmentTools />} />
        <Route path="/analytics" element={<BusinessIntelligence />} />
        <Route path="/performance" element={<PerformanceMonitor />} />
        <Route path="/security" element={<SecurityCenter />} />
        <Route path="/collaboration" element={<TeamCollaboration />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DashboardLayout>
  );
};


export default Index;
