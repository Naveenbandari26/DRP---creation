import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Project } from '@/types/project';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, DollarSign } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
}

const statusVariants = {
  draft: 'bg-muted text-muted-foreground',
  in_review: 'bg-warning text-warning-foreground',
  submitted: 'bg-primary text-primary-foreground',
  approved: 'bg-success text-success-foreground',
  revisions_requested: 'bg-destructive text-destructive-foreground',
};

export function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleClick = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <Card className="transition-all hover:shadow-md cursor-pointer group" onClick={handleClick}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg group-hover:text-primary transition-colors">
              {project.name}
            </CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
            </div>
          </div>
          <Badge className={cn('capitalize', statusVariants[project.status])}>
            {t(`projects.status.${project.status}`)}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{t('projects.scheme')}</span>
          <span className="font-medium">{t(`schemes.${project.scheme}`)}</span>
        </div>

        {project.estimatedCost && (
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">
              ₹{(project.estimatedCost / 100000).toFixed(2)}L
            </span>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Completion</span>
            <span className="font-medium">{project.completionPercentage}%</span>
          </div>
          <Progress value={project.completionPercentage} className="h-2" />
        </div>
      </CardContent>

      <CardFooter>
        <Button variant="ghost" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          Continue Working
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
