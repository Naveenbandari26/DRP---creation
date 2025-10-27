import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { ClipboardCheck, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function ReviewerDashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: 'Pending Reviews', value: 12, icon: Clock, color: 'text-warning' },
    { label: 'In Progress', value: 5, icon: ClipboardCheck, color: 'text-primary' },
    { label: 'Completed Today', value: 8, icon: CheckCircle, color: 'text-success' },
    { label: 'Requires Revision', value: 3, icon: AlertCircle, color: 'text-accent' },
  ];

  const recentAssignments = [
    { id: 1, title: 'MSE-CDP Textile Cluster DPR', entrepreneur: 'Priya Sharma', assigned: '2024-03-20', priority: 'High', status: 'Pending' },
    { id: 2, title: 'PMEGP Food Processing Unit', entrepreneur: 'Rajesh Kumar', assigned: '2024-03-19', priority: 'Medium', status: 'In Progress' },
    { id: 3, title: 'NABARD Dairy Farm Loan', entrepreneur: 'Lakshmi Devi', assigned: '2024-03-18', priority: 'Low', status: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reviewer Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Review and approve DPRs assigned to you
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Assignments</CardTitle>
              <CardDescription className="mt-1">
                DPRs awaiting your review
              </CardDescription>
            </div>
            <Button onClick={() => navigate('/reviewer/assignments')}>
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
                onClick={() => navigate(`/reviewer/projects/${assignment.id}/preview`)}
              >
                <div className="space-y-1">
                  <div className="font-semibold">{assignment.title}</div>
                  <div className="text-sm text-muted-foreground">
                    By {assignment.entrepreneur} • Assigned {assignment.assigned}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={
                    assignment.priority === 'High' ? 'destructive' :
                    assignment.priority === 'Medium' ? 'default' :
                    'secondary'
                  }>
                    {assignment.priority}
                  </Badge>
                  <Badge variant={assignment.status === 'In Progress' ? 'default' : 'outline'}>
                    {assignment.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
