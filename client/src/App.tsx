import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";
import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/ProtectedRoute";

import Help from "./pages/Help";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import NewProject from "./pages/NewProject";
import ProjectDetail from "./pages/ProjectDetail";
import Chat from "./pages/project/Chat";
import Sections from "./pages/project/Sections";
import Financials from "./pages/project/Financials";
import Templates from "./pages/Templates";
import Settings from "./pages/Settings";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminTemplates from "./pages/admin/Templates";
import AdminRules from "./pages/admin/Rules";
import AdminGlossary from "./pages/admin/Glossary";
import AdminFeatureFlags from "./pages/admin/FeatureFlags";
import AdminUsers from "./pages/admin/Users";
import AdminAuditLogs from "./pages/admin/AuditLogs";
import AdminIntegrations from "./pages/admin/Integrations";
import AdminSystem from "./pages/admin/System";
import ReviewerDashboard from "./pages/reviewer/ReviewerDashboard";
import ReviewerAssignments from "./pages/reviewer/Assignments";
import NotFound from "./pages/NotFound";
import Forbidden from "./pages/Forbidden";

const queryClient = new QueryClient();

const App = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
            <Route path="/signup" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Signup />} />
            
            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <AppShell><Dashboard /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects"
              element={
                <ProtectedRoute allowedRoles={['entrepreneur', 'cluster_spv', 'admin']}>
                  <AppShell><Projects /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/new"
              element={
                <ProtectedRoute allowedRoles={['entrepreneur', 'cluster_spv', 'admin']}>
                  <AppShell><NewProject /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/:id"
              element={
                <ProtectedRoute allowedRoles={['entrepreneur', 'cluster_spv', 'admin']}>
                  <AppShell><ProjectDetail /></AppShell>
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="chat" replace />} />
              <Route path="chat" element={<Chat />} />
              <Route path="sections" element={<Sections />} />
              <Route path="financials" element={<Financials />} />
              <Route path="schemes" element={<div className="text-center py-12 text-muted-foreground">Scheme matching coming soon...</div>} />
              <Route path="members" element={<div className="text-center py-12 text-muted-foreground">Member management coming soon...</div>} />
              <Route path="documents" element={<div className="text-center py-12 text-muted-foreground">Document management coming soon...</div>} />
              <Route path="review" element={<div className="text-center py-12 text-muted-foreground">Review panel coming soon...</div>} />
            </Route>
            <Route
              path="/templates"
              element={
                <ProtectedRoute>
                  <AppShell><Templates /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <AppShell><Settings /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/help"
              element={
                <ProtectedRoute>
                  <AppShell><Help /></AppShell>
                </ProtectedRoute>
              }
            />
            
            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AppShell><AdminDashboard /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/templates"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AppShell><AdminTemplates /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/rules"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AppShell><AdminRules /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/glossary"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AppShell><AdminGlossary /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/feature-flags"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AppShell><AdminFeatureFlags /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AppShell><AdminUsers /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/audit-logs"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AppShell><AdminAuditLogs /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/integrations"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AppShell><AdminIntegrations /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/system"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AppShell><AdminSystem /></AppShell>
                </ProtectedRoute>
              }
            />
            
            {/* Reviewer Routes */}
            <Route
              path="/reviewer"
              element={
                <ProtectedRoute allowedRoles={['reviewer', 'admin']}>
                  <AppShell><ReviewerDashboard /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/reviewer/assignments"
              element={
                <ProtectedRoute allowedRoles={['reviewer', 'admin']}>
                  <AppShell><ReviewerAssignments /></AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/reviewer/projects/:id/preview"
              element={
                <ProtectedRoute allowedRoles={['reviewer', 'admin']}>
                  <AppShell>
                    <div className="text-center py-12 text-muted-foreground">
                      DPR preview and review interface coming soon...
                    </div>
                  </AppShell>
                </ProtectedRoute>
              }
            />
            <Route
              path="/reviewer/projects/:id/feedback"
              element={
                <ProtectedRoute allowedRoles={['reviewer', 'admin']}>
                  <AppShell>
                    <div className="text-center py-12 text-muted-foreground">
                      Feedback submission interface coming soon...
                    </div>
                  </AppShell>
                </ProtectedRoute>
              }
            />
            
            {/* Error Pages */}
            <Route path="/403" element={<Forbidden />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
