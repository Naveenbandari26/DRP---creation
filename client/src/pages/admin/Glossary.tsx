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
import { Book, Plus, Edit, Trash2, Search, Download, Upload } from 'lucide-react';

export default function AdminGlossary() {
  const [searchQuery, setSearchQuery] = useState('');

  const terms = [
    { id: 1, english: 'Detailed Project Report', telugu: 'వివరణాత్మక ప్రాజెక్ట్ నివేదిక', category: 'General', verified: true },
    { id: 2, english: 'Working Capital', telugu: 'పని మూలధనం', category: 'Financial', verified: true },
    { id: 3, english: 'Break-even Point', telugu: 'సమతుల్య స్థితి', category: 'Financial', verified: true },
    { id: 4, english: 'Promoter Contribution', telugu: 'ప్రమోటర్ సహకారం', category: 'Financial', verified: false },
    { id: 5, english: 'Cluster Development', telugu: 'క్లస్టర్ అభివృద్ధి', category: 'General', verified: true },
    { id: 6, english: 'Internal Rate of Return', telugu: 'అంతర్గత రాబడి రేటు', category: 'Financial', verified: true },
    { id: 7, english: 'Fixed Assets', telugu: 'స్థిర ఆస్తులు', category: 'Financial', verified: true },
    { id: 8, english: 'Machinery & Equipment', telugu: 'యంత్రాలు మరియు పరికరాలు', category: 'Technical', verified: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Glossary Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage bilingual terminology (English ↔ Telugu)
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Term
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Terms
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{terms.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Verified
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {terms.filter(t => t.verified).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Review
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">
              {terms.filter(t => !t.verified).length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search terms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Upload className="mr-2 h-4 w-4" />
          Import CSV
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bilingual Glossary</CardTitle>
          <CardDescription>
            English to Telugu translations for DPR terminology
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>English Term</TableHead>
                <TableHead>Telugu Translation</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {terms.map((term) => (
                <TableRow key={term.id}>
                  <TableCell className="font-medium">{term.english}</TableCell>
                  <TableCell className="font-telugu text-base">{term.telugu}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{term.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={term.verified ? 'default' : 'secondary'}>
                      {term.verified ? 'Verified' : 'Pending'}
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
