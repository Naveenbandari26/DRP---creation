import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Plus, Download } from 'lucide-react';

const cashFlowData = [
  { year: 'Year 1', inflow: 5000000, outflow: 4200000, net: 800000 },
  { year: 'Year 2', inflow: 6500000, outflow: 4800000, net: 1700000 },
  { year: 'Year 3', inflow: 8200000, outflow: 5500000, net: 2700000 },
  { year: 'Year 4', inflow: 10500000, outflow: 6300000, net: 4200000 },
  { year: 'Year 5', inflow: 13200000, outflow: 7200000, net: 6000000 },
];

export default function Financials() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">IRR</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18.5%</div>
            <p className="text-xs text-success mt-1">Above threshold</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">NPV</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹42.3L</div>
            <p className="text-xs text-success mt-1">Positive value</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">DSCR</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.65</div>
            <p className="text-xs text-success mt-1">Healthy coverage</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Break-even</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24 mo</div>
            <p className="text-xs text-muted-foreground mt-1">From start</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Financial Modeling</CardTitle>
              <CardDescription>
                Configure inputs and view projections
              </CardDescription>
            </div>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="inputs">
            <TabsList>
              <TabsTrigger value="inputs">Inputs</TabsTrigger>
              <TabsTrigger value="projections">Projections</TabsTrigger>
              <TabsTrigger value="charts">Charts</TabsTrigger>
            </TabsList>

            <TabsContent value="inputs" className="space-y-6 mt-6">
              {/* Capital Expenditure */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Capital Expenditure (CAPEX)</h3>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Item
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Unit Cost (₹)</TableHead>
                      <TableHead>Total (₹)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Machinery</TableCell>
                      <TableCell>1</TableCell>
                      <TableCell>1,500,000</TableCell>
                      <TableCell className="font-medium">1,500,000</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Building & Infrastructure</TableCell>
                      <TableCell>1</TableCell>
                      <TableCell>800,000</TableCell>
                      <TableCell className="font-medium">800,000</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Equipment</TableCell>
                      <TableCell>3</TableCell>
                      <TableCell>50,000</TableCell>
                      <TableCell className="font-medium">150,000</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              {/* Financing Mix */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Financing Mix</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="equity">Equity (₹)</Label>
                    <Input id="equity" type="number" defaultValue="750000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="loan">Bank Loan (₹)</Label>
                    <Input id="loan" type="number" defaultValue="1500000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subsidy">Subsidy (₹)</Label>
                    <Input id="subsidy" type="number" defaultValue="250000" />
                  </div>
                </div>
              </div>

              {/* Assumptions */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Assumptions</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="interest">Interest Rate (%)</Label>
                    <Input id="interest" type="number" step="0.1" defaultValue="9.5" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="term">Loan Term (years)</Label>
                    <Input id="term" type="number" defaultValue="7" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="growth">Revenue Growth (%)</Label>
                    <Input id="growth" type="number" step="0.1" defaultValue="15" />
                  </div>
                </div>
              </div>

              <Button>Calculate Projections</Button>
            </TabsContent>

            <TabsContent value="projections" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Cash Flow Statement (5 Years)</h3>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Year</TableHead>
                        <TableHead>Cash Inflow (₹)</TableHead>
                        <TableHead>Cash Outflow (₹)</TableHead>
                        <TableHead>Net Cash Flow (₹)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {cashFlowData.map((row) => (
                        <TableRow key={row.year}>
                          <TableCell className="font-medium">{row.year}</TableCell>
                          <TableCell className="text-success">{row.inflow.toLocaleString()}</TableCell>
                          <TableCell className="text-destructive">{row.outflow.toLocaleString()}</TableCell>
                          <TableCell className="font-medium">{row.net.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="charts" className="mt-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Cash Flow Projection</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={cashFlowData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="inflow" stroke="hsl(var(--success))" name="Inflow" />
                    <Line type="monotone" dataKey="outflow" stroke="hsl(var(--destructive))" name="Outflow" />
                    <Line type="monotone" dataKey="net" stroke="hsl(var(--primary))" name="Net" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Revenue vs Expenses</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={cashFlowData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="inflow" fill="hsl(var(--success))" name="Revenue" />
                    <Bar dataKey="outflow" fill="hsl(var(--destructive))" name="Expenses" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
