import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Sections() {
  const { t } = useTranslation();
  const [currentSection, setCurrentSection] = useState('introduction');

  const sections = [
    { id: 'introduction', label: t('projects.sections.introduction'), completion: 100 },
    { id: 'promoter', label: t('projects.sections.promoter'), completion: 80 },
    { id: 'market', label: t('projects.sections.market'), completion: 40 },
    { id: 'technology', label: t('projects.sections.technology'), completion: 20 },
    { id: 'financials', label: t('projects.sections.financials'), completion: 0 },
    { id: 'risk', label: t('projects.sections.risk'), completion: 0 },
    { id: 'esg', label: t('projects.sections.esg'), completion: 0 },
    { id: 'annexures', label: t('projects.sections.annexures'), completion: 0 },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Section Editor</CardTitle>
          <CardDescription>
            Edit each section of your DPR using structured forms
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={currentSection} onValueChange={setCurrentSection}>
            <TabsList className="w-full justify-start flex-wrap h-auto gap-2">
              {sections.map((section) => (
                <TabsTrigger
                  key={section.id}
                  value={section.id}
                  className="flex items-center gap-2"
                >
                  {section.completion === 100 && (
                    <CheckCircle2 className="h-4 w-4 text-success" />
                  )}
                  {section.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="introduction" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="project-title">Project Title</Label>
                <Input id="project-title" defaultValue="Textile Processing Unit - Vijayawada" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="executive-summary">Executive Summary</Label>
                <Textarea
                  id="executive-summary"
                  rows={6}
                  defaultValue="This project aims to establish a modern textile processing unit in Vijayawada with state-of-the-art machinery and sustainable practices..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="objectives">Project Objectives</Label>
                <Textarea
                  id="objectives"
                  rows={4}
                  placeholder="List the main objectives of your project..."
                />
              </div>

              <Button>Save Section</Button>
            </TabsContent>

            <TabsContent value="promoter" className="space-y-4 mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="promoter-name">Promoter Name</Label>
                  <Input id="promoter-name" placeholder="Full name" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="qualification">Qualification</Label>
                  <Input id="qualification" placeholder="Educational qualification" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input id="experience" type="number" placeholder="Years" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Contact Phone</Label>
                  <Input id="phone" type="tel" placeholder="+91 " />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="background">Professional Background</Label>
                <Textarea
                  id="background"
                  rows={6}
                  placeholder="Describe your professional experience and relevant background..."
                />
              </div>

              <Button>Save Section</Button>
            </TabsContent>

            <TabsContent value="market" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="market-overview">Market Overview</Label>
                <Textarea
                  id="market-overview"
                  rows={6}
                  placeholder="Describe the market landscape, size, and trends..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="target-segments">Target Customer Segments</Label>
                <Textarea
                  id="target-segments"
                  rows={4}
                  placeholder="Define your primary and secondary customer segments..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="competitive-analysis">Competitive Analysis</Label>
                <Textarea
                  id="competitive-analysis"
                  rows={4}
                  placeholder="Analyze competitors and your competitive advantages..."
                />
              </div>

              <Button>Save Section</Button>
            </TabsContent>

            {/* Add more section contents as needed */}
          </Tabs>
        </CardContent>
      </Card>

      {/* Section Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sections.map((section) => (
              <div key={section.id} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span>{section.label}</span>
                  <span className="text-muted-foreground">{section.completion}%</span>
                </div>
                <Progress value={section.completion} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
