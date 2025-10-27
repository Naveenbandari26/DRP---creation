import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Upload, Layout } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function QuickActions() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const actions = [
    {
      title: t('dashboard.startDpr'),
      description: 'Create a new DPR project',
      icon: Plus,
      onClick: () => navigate('/projects/new'),
      variant: 'default' as const,
    },
    {
      title: t('dashboard.importUdyam'),
      description: 'Import from Udyam registration',
      icon: Upload,
      onClick: () => {},
      variant: 'outline' as const,
    },
    {
      title: t('dashboard.browseTemplates'),
      description: 'Browse available templates',
      icon: Layout,
      onClick: () => navigate('/templates'),
      variant: 'outline' as const,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('dashboard.quickActions')}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {actions.map((action, index) => (
          <Button
            key={index}
            variant={action.variant}
            className="h-auto flex-col items-start gap-2 p-4"
            onClick={action.onClick}
          >
            <div className="flex items-center gap-2 w-full">
              <action.icon className="h-5 w-5" />
              <span className="font-semibold">{action.title}</span>
            </div>
            <span className="text-xs text-muted-foreground">
              {action.description}
            </span>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
