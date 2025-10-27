import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import {
  Layout,
  Database,
  Book,
  Flag,
  UserCog,
  FileBarChart,
  Link as LinkIcon,
  Cog,
} from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const adminSections = [
    {
      title: 'Template Management',
      description: 'Create and manage DPR templates',
      icon: Layout,
      path: '/admin/templates',
      color: 'text-primary',
    },
    {
      title: 'Validation Rules',
      description: 'Configure scheme-specific rules',
      icon: Database,
      path: '/admin/rules',
      color: 'text-success',
    },
    {
      title: 'Glossary',
      description: 'Manage bilingual terminology',
      icon: Book,
      path: '/admin/glossary',
      color: 'text-accent',
    },
    {
      title: 'Feature Flags',
      description: 'Control feature availability',
      icon: Flag,
      path: '/admin/feature-flags',
      color: 'text-warning',
    },
    {
      title: 'User Management',
      description: 'Manage users and roles',
      icon: UserCog,
      path: '/admin/users',
      color: 'text-primary',
    },
    {
      title: 'Audit Logs',
      description: 'View system activity logs',
      icon: FileBarChart,
      path: '/admin/audit-logs',
      color: 'text-success',
    },
    {
      title: 'Integrations',
      description: 'Monitor integration health',
      icon: LinkIcon,
      path: '/admin/integrations',
      color: 'text-accent',
    },
    {
      title: 'System Settings',
      description: 'Configure system parameters',
      icon: Cog,
      path: '/admin/system',
      color: 'text-warning',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Console</h1>
        <p className="text-muted-foreground mt-1">
          Manage templates, rules, users, and system configuration
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {adminSections.map((section) => (
          <Card
            key={section.path}
            className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50"
            onClick={() => navigate(section.path)}
          >
            <CardHeader>
              <section.icon className={`h-8 w-8 mb-2 ${section.color}`} />
              <CardTitle className="text-lg">{section.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {section.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Templates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <p className="text-xs text-muted-foreground mt-1">Across 6 schemes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-success mt-1">+12% this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              DPRs This Month
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">342</div>
            <p className="text-xs text-success mt-1">+8% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">Healthy</div>
            <p className="text-xs text-muted-foreground mt-1">All integrations OK</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
