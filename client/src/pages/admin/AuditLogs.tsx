import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { FileBarChart, Search, Download, Filter } from 'lucide-react';

export default function AdminAuditLogs() {
  const [searchQuery, setSearchQuery] = useState('');

  const logs = [
    { id: 1, timestamp: '2024-03-21 14:35:22', user: 'Rajesh Kumar', action: 'Project Created', resource: 'Project #234', ip: '203.122.45.67', status: 'Success' },
    { id: 2, timestamp: '2024-03-21 14:32:10', user: 'Priya Sharma', action: 'Template Updated', resource: 'MSE-CDP Template', ip: '203.122.45.68', status: 'Success' },
    { id: 3, timestamp: '2024-03-21 14:28:45', user: 'Admin User', action: 'User Role Changed', resource: 'User #45', ip: '203.122.45.69', status: 'Success' },
    { id: 4, timestamp: '2024-03-21 14:15:33', user: 'Dr. Suresh Rao', action: 'Review Submitted', resource: 'Project #232', ip: '203.122.45.70', status: 'Success' },
    { id: 5, timestamp: '2024-03-21 14:10:21', user: 'Unknown User', action: 'Login Failed', resource: 'SSO Authentication', ip: '192.168.1.100', status: 'Failed' },
    { id: 6, timestamp: '2024-03-21 14:05:17', user: 'Lakshmi Devi', action: 'Document Uploaded', resource: 'Project #230', ip: '203.122.45.71', status: 'Success' },
    { id: 7, timestamp: '2024-03-21 13:58:44', user: 'Admin User', action: 'Rule Activated', resource: 'DSCR Validation', ip: '203.122.45.69', status: 'Success' },
    { id: 8, timestamp: '2024-03-21 13:45:12', user: 'Priya Sharma', action: 'Member Added', resource: 'Cluster #12', ip: '203.122.45.68', status: 'Success' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Audit Logs</h1>
          <p className="text-muted-foreground mt-1">
            View system activity and security events
          </p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Export Logs
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logs.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Last 24 hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Success Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {Math.round((logs.filter(l => l.status === 'Success').length / logs.length) * 100)}%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Failed Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {logs.filter(l => l.status === 'Failed').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Unique Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(logs.map(l => l.user)).size}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
          <CardDescription>
            Chronological record of system events and user actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Resource</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono text-xs">{log.timestamp}</TableCell>
                  <TableCell>{log.user}</TableCell>
                  <TableCell>{log.action}</TableCell>
                  <TableCell className="text-muted-foreground">{log.resource}</TableCell>
                  <TableCell className="font-mono text-xs">{log.ip}</TableCell>
                  <TableCell>
                    <Badge variant={log.status === 'Success' ? 'default' : 'destructive'}>
                      {log.status}
                    </Badge>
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
