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
import { Database, Plus, Edit, Trash2, Search, AlertCircle } from 'lucide-react';

export default function AdminRules() {
  const [searchQuery, setSearchQuery] = useState('');

  const rules = [
    { id: 1, name: 'PMEGP Cost Limit', scheme: 'PMEGP', type: 'Validation', rule: 'Max project cost ≤ ₹25 lakhs (Manufacturing)', severity: 'Error', active: true },
    { id: 2, name: 'MSE-CDP Member Minimum', scheme: 'MSE-CDP', type: 'Validation', rule: 'Cluster must have ≥ 10 member enterprises', severity: 'Error', active: true },
    { id: 3, name: 'DSCR Threshold', scheme: 'All', type: 'Financial', rule: 'DSCR should be ≥ 1.25', severity: 'Warning', active: true },
    { id: 4, name: 'Promoter Contribution', scheme: 'SIDBI', type: 'Financial', rule: 'Promoter equity ≥ 20% of project cost', severity: 'Error', active: true },
    { id: 5, name: 'IRR Benchmark', scheme: 'All', type: 'Financial', rule: 'IRR should be ≥ 15%', severity: 'Info', active: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Validation Rules</h1>
          <p className="text-muted-foreground mt-1">
            Configure scheme-specific validation and business rules
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Rule
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{rules.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {rules.filter(r => r.active).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Error Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {rules.filter(r => r.severity === 'Error').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search rules..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Rules</CardTitle>
          <CardDescription>
            Validation and business rules applied during DPR creation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Scheme</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Rule Logic</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rules.map((rule) => (
                <TableRow key={rule.id}>
                  <TableCell className="font-medium">{rule.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{rule.scheme}</Badge>
                  </TableCell>
                  <TableCell>{rule.type}</TableCell>
                  <TableCell className="max-w-md truncate">{rule.rule}</TableCell>
                  <TableCell>
                    <Badge variant={
                      rule.severity === 'Error' ? 'destructive' : 
                      rule.severity === 'Warning' ? 'default' : 
                      'secondary'
                    }>
                      {rule.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={rule.active ? 'default' : 'secondary'}>
                      {rule.active ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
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
