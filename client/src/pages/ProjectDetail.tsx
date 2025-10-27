import { useParams, Link, Outlet, useLocation } from 'react-router-dom';
import { mockProjects } from '@/mocks/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { t } = useTranslation();
  
  const project = mockProjects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Project not found</h2>
          <p className="text-muted-foreground mt-2">
            The project you're looking for doesn't exist.
          </p>
          <Button asChild className="mt-4">
            <Link to="/projects">Back to Projects</Link>
          </Button>
        </div>
      </div>
    );
  }

  const currentTab = location.pathname.split('/').pop() || 'chat';

  const tabs = [
    { value: 'chat', label: 'Chat Builder', path: `/projects/${id}/chat` },
    { value: 'sections', label: 'Sections', path: `/projects/${id}/sections` },
    { value: 'financials', label: 'Financials', path: `/projects/${id}/financials` },
    { value: 'schemes', label: 'Schemes', path: `/projects/${id}/schemes` },
    { value: 'documents', label: 'Documents', path: `/projects/${id}/documents` },
    { value: 'review', label: 'Review', path: `/projects/${id}/review` },
  ];

  if (project.type === 'cluster') {
    tabs.splice(4, 0, { 
      value: 'members', 
      label: 'Members', 
      path: `/projects/${id}/members` 
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link to="/projects">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight">
                  {project.name}
                </h1>
                <Badge className={cn(
                  'capitalize',
                  project.status === 'approved' && 'bg-success text-success-foreground'
                )}>
                  {t(`projects.status.${project.status}`)}
                </Badge>
              </div>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span>{t(`schemes.${project.scheme}`)}</span>
                <span>•</span>
                <span>{project.location}</span>
                <span>•</span>
                <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download Draft
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-card border rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Project Completion</span>
          <span className="text-sm text-muted-foreground">
            {project.completionPercentage}%
          </span>
        </div>
        <Progress value={project.completionPercentage} className="h-2" />
      </div>

      {/* Tabs */}
      <Tabs value={currentTab}>
        <TabsList className="w-full justify-start">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} asChild>
              <Link to={tab.path}>{tab.label}</Link>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Content */}
      <div className="min-h-[500px]">
        <Outlet />
      </div>
    </div>
  );
}
