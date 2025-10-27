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
import { Layout, Plus, Edit, Trash2, Search, Download, Upload } from 'lucide-react';

export default function AdminTemplates() {
  const [searchQuery, setSearchQuery] = useState('');

  const templates = [
    { id: 1, name: 'MSE-CDP DPR Template', scheme: 'MSE-CDP', version: '2.1', language: 'English', status: 'Published', lastUpdated: '2024-03-15' },
    { id: 2, name: 'MSE-CDP DPR Template (Telugu)', scheme: 'MSE-CDP', version: '2.1', language: 'Telugu', status: 'Published', lastUpdated: '2024-03-15' },
    { id: 3, name: 'SFURTI Project Template', scheme: 'SFURTI', version: '1.8', language: 'English', status: 'Published', lastUpdated: '2024-03-10' },
    { id: 4, name: 'PMEGP Business Plan', scheme: 'PMEGP', version: '3.0', language: 'English', status: 'Draft', lastUpdated: '2024-03-20' },
    { id: 5, name: 'NABARD Loan Proposal', scheme: 'NABARD', version: '1.5', language: 'English', status: 'Published', lastUpdated: '2024-02-28' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Template Management</h1>
          <p className="text-muted-foreground mt-1">
            Create and manage DPR templates for different schemes
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Template
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Upload className="mr-2 h-4 w-4" />
          Import
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Templates</CardTitle>
          <CardDescription>
            {templates.length} templates across multiple schemes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Scheme</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Language</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {templates.map((template) => (
                <TableRow key={template.id}>
                  <TableCell className="font-medium">{template.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{template.scheme}</Badge>
                  </TableCell>
                  <TableCell>{template.version}</TableCell>
                  <TableCell>{template.language}</TableCell>
                  <TableCell>
                    <Badge variant={template.status === 'Published' ? 'default' : 'secondary'}>
                      {template.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{template.lastUpdated}</TableCell>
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
