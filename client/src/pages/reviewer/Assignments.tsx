import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Search, Eye } from 'lucide-react';

export default function ReviewerAssignments() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const assignments = [
    { id: 1, title: 'MSE-CDP Textile Cluster DPR', scheme: 'MSE-CDP', entrepreneur: 'Priya Sharma', assigned: '2024-03-20', dueDate: '2024-03-27', priority: 'High', status: 'Pending' },
    { id: 2, title: 'PMEGP Food Processing Unit', scheme: 'PMEGP', entrepreneur: 'Rajesh Kumar', assigned: '2024-03-19', dueDate: '2024-03-26', priority: 'Medium', status: 'In Progress' },
    { id: 3, title: 'NABARD Dairy Farm Loan', scheme: 'NABARD', entrepreneur: 'Lakshmi Devi', assigned: '2024-03-18', dueDate: '2024-03-25', priority: 'Low', status: 'Pending' },
    { id: 4, title: 'SFURTI Handicraft Cluster', scheme: 'SFURTI', entrepreneur: 'Kumar Swamy', assigned: '2024-03-17', dueDate: '2024-03-24', priority: 'High', status: 'In Progress' },
    { id: 5, title: 'SIDBI Manufacturing Unit', scheme: 'SIDBI', entrepreneur: 'Anita Reddy', assigned: '2024-03-16', dueDate: '2024-03-23', priority: 'Medium', status: 'Completed' },
    { id: 6, title: 'PMEGP Service Sector DPR', scheme: 'PMEGP', entrepreneur: 'Venkat Rao', assigned: '2024-03-15', dueDate: '2024-03-22', priority: 'Low', status: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Review Assignments</h1>
        <p className="text-muted-foreground mt-1">
          All DPRs assigned to you for review and approval
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Assigned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assignments.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">
              {assignments.filter(a => a.status === 'Pending').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              In Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {assignments.filter(a => a.status === 'In Progress').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {assignments.filter(a => a.status === 'Completed').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search assignments..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Assignments</CardTitle>
          <CardDescription>
            Click on any row to review the DPR
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>DPR Title</TableHead>
                <TableHead>Scheme</TableHead>
                <TableHead>Entrepreneur</TableHead>
                <TableHead>Assigned</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignments.map((assignment) => (
                <TableRow 
                  key={assignment.id}
                  className="cursor-pointer hover:bg-accent/50"
                  onClick={() => navigate(`/reviewer/projects/${assignment.id}/preview`)}
                >
                  <TableCell className="font-medium">{assignment.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{assignment.scheme}</Badge>
                  </TableCell>
                  <TableCell>{assignment.entrepreneur}</TableCell>
                  <TableCell>{assignment.assigned}</TableCell>
                  <TableCell>{assignment.dueDate}</TableCell>
                  <TableCell>
                    <Badge variant={
                      assignment.priority === 'High' ? 'destructive' :
                      assignment.priority === 'Medium' ? 'default' :
                      'secondary'
                    }>
                      {assignment.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      assignment.status === 'Completed' ? 'default' :
                      assignment.status === 'In Progress' ? 'secondary' :
                      'outline'
                    }>
                      {assignment.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/reviewer/projects/${assignment.id}/preview`);
                      }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
