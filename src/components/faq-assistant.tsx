
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { faqAiAssistant, FaqAiAssistantInput } from '@/ai/flows/faq-ai-assistant';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const formSchema = z.object({
  question: z.string().min(10, 'Please ask a more detailed question.'),
});

const FaqAssistant = () => {
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const form = useForm<FaqAiAssistantInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: '',
    },
  });

  const handleSubmit = async (values: FaqAiAssistantInput) => {
    setIsLoading(true);
    setAnswer('');
    setError('');
    try {
      const result = await faqAiAssistant(values);
      setAnswer(result.answer);
    } catch (e) {
      console.error(e);
      setError('Sorry, I had trouble finding an answer. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col sm:flex-row items-start gap-4">
          <FormField
            control={form.control}
            name="question"
            render={({ field }) => (
              <FormItem className="flex-1 w-full">
                <FormControl>
                  <Input className="bg-card" placeholder="e.g., Will I get placement support?" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? <Loader2 className="animate-spin" /> : <><Sparkles className="mr-2 h-4 w-4" /> Ask AI</>}
          </Button>
        </form>
      </Form>
      {isLoading && (
         <Card className="mt-6 animate-pulse">
            <CardHeader>
                <div className="h-4 bg-muted rounded w-1/4"></div>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    <div className="h-4 bg-muted rounded w-full"></div>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                </div>
            </CardContent>
         </Card>
      )}
      {error && !isLoading && (
        <Card className="mt-6 border-destructive bg-destructive/10">
            <CardHeader>
                <CardTitle className="text-destructive">Error</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-destructive">{error}</p>
            </CardContent>
        </Card>
      )}
      {answer && !isLoading && (
        <Card className="mt-6 bg-primary/10 border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
                <Sparkles />
                AI-Generated Answer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90">{answer}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default FaqAssistant;
