import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { SchemeType, ProjectType } from '@/types/project';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function NewProject() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    scheme: '' as SchemeType,
    type: 'individual' as ProjectType,
    sector: '',
    location: '',
    estimatedCost: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.scheme) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Mock project creation
    toast.success('Project created successfully!');
    navigate('/projects/proj-1');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {t('projects.new')}
          </h1>
          <p className="text-muted-foreground mt-1">
            Start a new DPR project by selecting a scheme and providing basic details
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Project Details</CardTitle>
            <CardDescription>
              Provide basic information about your project
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Project Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Project Name *</Label>
              <Input
                id="name"
                placeholder="e.g., Textile Processing Unit"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            {/* Scheme Selection */}
            <div className="space-y-2">
              <Label htmlFor="scheme">Scheme / Format *</Label>
              <Select 
                value={formData.scheme} 
                onValueChange={(v) => setFormData({ ...formData, scheme: v as SchemeType })}
              >
                <SelectTrigger id="scheme">
                  <SelectValue placeholder="Select a scheme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mse_cdp">MSE-CDP (Cluster Development)</SelectItem>
                  <SelectItem value="sfurti">SFURTI (Traditional Industries)</SelectItem>
                  <SelectItem value="pmegp">PMEGP (Employment Generation)</SelectItem>
                  <SelectItem value="nabard">NABARD (Rural Infrastructure)</SelectItem>
                  <SelectItem value="sidbi">SIDBI (MSME Financing)</SelectItem>
                  <SelectItem value="standard">Standard MSME Business Plan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Project Type */}
            <div className="space-y-2">
              <Label>Project Type *</Label>
              <RadioGroup 
                value={formData.type} 
                onValueChange={(v) => setFormData({ ...formData, type: v as ProjectType })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="individual" id="individual" />
                  <Label htmlFor="individual" className="font-normal cursor-pointer">
                    Individual Enterprise
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cluster" id="cluster" />
                  <Label htmlFor="cluster" className="font-normal cursor-pointer">
                    Cluster / SPV (Multiple Enterprises)
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Sector */}
            <div className="space-y-2">
              <Label htmlFor="sector">Sector</Label>
              <Input
                id="sector"
                placeholder="e.g., Textiles, Food Processing, Handicrafts"
                value={formData.sector}
                onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="e.g., Vijayawada, Andhra Pradesh"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>

            {/* Estimated Cost */}
            <div className="space-y-2">
              <Label htmlFor="cost">Estimated Cost (₹)</Label>
              <Input
                id="cost"
                type="number"
                placeholder="e.g., 2500000"
                value={formData.estimatedCost}
                onChange={(e) => setFormData({ ...formData, estimatedCost: e.target.value })}
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Brief Description</Label>
              <Textarea
                id="description"
                placeholder="Describe your project goals and objectives..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Button type="submit" className="flex-1">
                Create Project
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate('/dashboard')}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
