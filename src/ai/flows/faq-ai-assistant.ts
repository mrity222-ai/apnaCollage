// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview An AI agent that answers questions about the course.
 *
 * - faqAiAssistant - A function that answers questions about the course.
 * - FaqAiAssistantInput - The input type for the faqAiAssistant function.
 * - FaqAiAssistantOutput - The return type for the faqAiAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FaqAiAssistantInputSchema = z.object({
  question: z.string().describe('The question to answer.'),
});
export type FaqAiAssistantInput = z.infer<typeof FaqAiAssistantInputSchema>;

const FaqAiAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type FaqAiAssistantOutput = z.infer<typeof FaqAiAssistantOutputSchema>;

export async function faqAiAssistant(input: FaqAiAssistantInput): Promise<FaqAiAssistantOutput> {
  return faqAiAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'faqAiAssistantPrompt',
  input: {schema: FaqAiAssistantInputSchema},
  output: {schema: FaqAiAssistantOutputSchema},
  prompt: `You are a helpful AI assistant answering questions about the DeltaLearn MERN stack development course.

  Here are some frequently asked questions and their answers:

  Do I need prior coding experience? No, this course is designed for beginners.
  Is this course lifetime access? Yes, you will have lifetime access to the course materials.
  Will I get placement support? Yes, we offer placement support to help you find a job after completing the course.

  Now, answer the following question:

  {{question}}`,
});

const faqAiAssistantFlow = ai.defineFlow(
  {
    name: 'faqAiAssistantFlow',
    inputSchema: FaqAiAssistantInputSchema,
    outputSchema: FaqAiAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
