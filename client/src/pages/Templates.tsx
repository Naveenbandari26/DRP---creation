import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockTemplates } from '@/mocks/data';
import { Search, FileText } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Templates() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = mockTemplates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {t('nav.templates')}
          </h1>
          <p className="text-muted-foreground mt-1">
            Browse and apply pre-configured templates for your DPR
          </p>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <FileText className="h-10 w-10 text-primary" />
                <Badge>{t(`schemes.${template.scheme}`)}</Badge>
              </div>
              <CardTitle className="mt-4">{template.name}</CardTitle>
              <CardDescription>
                Version {template.version} • {template.language === 'en' ? 'English' : 'తెలుగు'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Complete template for {t(`schemes.${template.scheme}`)} scheme with all required sections and validations.
              </p>
            </CardContent>
            <CardFooter className="mt-auto">
              <div className="flex gap-2 w-full">
                <Button variant="outline" className="flex-1">Preview</Button>
                <Button className="flex-1">Apply Template</Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
