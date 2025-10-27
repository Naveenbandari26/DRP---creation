import { Button } from '@/components/ui/button';
import { Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Forbidden() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
            <Shield className="h-10 w-10 text-destructive" />
          </div>
        </div>
        <h1 className="text-4xl font-bold">403</h1>
        <p className="text-xl text-muted-foreground">Access Denied</p>
        <p className="text-sm text-muted-foreground max-w-sm">
          You don't have permission to access this resource. Please contact your administrator if you believe this is an error.
        </p>
        <div className="flex gap-2 justify-center pt-4">
          <Button onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </Button>
          <Button variant="outline" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}
