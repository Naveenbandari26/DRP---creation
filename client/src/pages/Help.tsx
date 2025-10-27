import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useTranslation } from 'react-i18next';

export default function Help() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('nav.help')}</h1>
        <p className="text-muted-foreground mt-1">
          Find answers to common questions and get support
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>Common questions about DPR Builder</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>What is a DPR?</AccordionTrigger>
              <AccordionContent>
                A Detailed Project Report (DPR) is a comprehensive document that outlines all aspects of a project including technical, financial, marketing, and management details. It's required for securing loans and subsidies under various MSME schemes.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Which schemes are supported?</AccordionTrigger>
              <AccordionContent>
                We support PMEGP, MSE-CDP, SFURTI, NABARD, SIDBI, and standard MSME business plans. Each scheme has specific templates and validation rules.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How do I use voice input?</AccordionTrigger>
              <AccordionContent>
                Enable voice input in Settings. You can then use the microphone button in the chat interface to speak your responses in English or Telugu.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
