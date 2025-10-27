import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/stores/authStore';
import { KPICard } from '@/components/dashboard/KPICard';
import { ProjectCard } from '@/components/dashboard/ProjectCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { mockProjects } from '@/mocks/data';
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  Globe
} from 'lucide-react';

export default function Dashboard() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);

  // Filter projects based on user
  const userProjects = user?.role === 'admin' 
    ? mockProjects 
    : mockProjects.filter(p => p.ownerId === user?.id);

  const stats = {
    started: userProjects.length,
    completed: userProjects.filter(p => p.status === 'approved').length,
    avgTime: '18 days',
    acceptanceRate: '87%',
    languageUsage: '45% EN / 55% TE',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {t('dashboard.title')}
        </h1>
        <p className="text-muted-foreground mt-1">
          {t('dashboard.welcome')}, {user?.name}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <KPICard
          title={t('dashboard.stats.started')}
          value={stats.started}
          icon={FileText}
          variant="primary"
        />
        <KPICard
          title={t('dashboard.stats.completed')}
          value={stats.completed}
          icon={CheckCircle}
          variant="success"
        />
        <KPICard
          title={t('dashboard.stats.avgTime')}
          value={stats.avgTime}
          icon={Clock}
          variant="default"
        />
        <KPICard
          title={t('dashboard.stats.acceptanceRate')}
          value={stats.acceptanceRate}
          icon={TrendingUp}
          variant="accent"
          trend={{ value: 5, positive: true }}
        />
        <KPICard
          title={t('dashboard.stats.languageUsage')}
          value={stats.languageUsage}
          icon={Globe}
          variant="default"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Recent Projects */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">
              {t('dashboard.recentProjects')}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {userProjects.slice(0, 4).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
