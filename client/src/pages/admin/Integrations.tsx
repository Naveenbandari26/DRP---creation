import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link as LinkIcon, CheckCircle2, XCircle, AlertCircle, Settings } from 'lucide-react';

export default function AdminIntegrations() {
  const integrations = [
    { 
      id: 1, 
      name: 'AP MSME ONE SSO', 
      description: 'Single Sign-On authentication',
      status: 'healthy', 
      lastChecked: '2024-03-21 14:30:00',
      uptime: '99.9%',
      responseTime: '120ms'
    },
    { 
      id: 2, 
      name: 'Udyam Portal', 
      description: 'Fetch enterprise registration details',
      status: 'healthy', 
      lastChecked: '2024-03-21 14:29:45',
      uptime: '98.5%',
      responseTime: '850ms'
    },
    { 
      id: 3, 
      name: 'DigiLocker', 
      description: 'Document verification and fetch',
      status: 'warning', 
      lastChecked: '2024-03-21 14:28:30',
      uptime: '95.2%',
      responseTime: '2.3s'
    },
    { 
      id: 4, 
      name: 'OpenAI GPT', 
      description: 'AI-powered chat and suggestions',
      status: 'healthy', 
      lastChecked: '2024-03-21 14:30:15',
      uptime: '99.7%',
      responseTime: '450ms'
    },
    { 
      id: 5, 
      name: 'WhatsApp Business API', 
      description: 'Notifications and updates',
      status: 'error', 
      lastChecked: '2024-03-21 14:15:20',
      uptime: '87.3%',
      responseTime: 'N/A'
    },
    { 
      id: 6, 
      name: 'AWS Polly', 
      description: 'Text-to-speech for voice output',
      status: 'healthy', 
      lastChecked: '2024-03-21 14:29:50',
      uptime: '99.8%',
      responseTime: '180ms'
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle2 className="h-5 w-5 text-success" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-warning" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-destructive" />;
      default:
        return <AlertCircle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'healthy':
        return <Badge variant="default">Healthy</Badge>;
      case 'warning':
        return <Badge variant="secondary">Warning</Badge>;
      case 'error':
        return <Badge variant="destructive">Error</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Integrations</h1>
          <p className="text-muted-foreground mt-1">
            Monitor external service health and connectivity
          </p>
        </div>
        <Button>
          <Settings className="mr-2 h-4 w-4" />
          Configure
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Integrations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{integrations.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Healthy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {integrations.filter(i => i.status === 'healthy').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Warnings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">
              {integrations.filter(i => i.status === 'warning').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Errors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {integrations.filter(i => i.status === 'error').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {integrations.map((integration) => (
          <Card key={integration.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(integration.status)}
                  <div>
                    <CardTitle className="text-lg">{integration.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {integration.description}
                    </CardDescription>
                  </div>
                </div>
                {getStatusBadge(integration.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Uptime</div>
                  <div className="font-semibold">{integration.uptime}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Response</div>
                  <div className="font-semibold">{integration.responseTime}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Last Check</div>
                  <div className="font-mono text-xs">{integration.lastChecked.split(' ')[1]}</div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Test Connection
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  View Logs
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
