'use server';

/**
 * @fileOverview Generates a concise summary of a symptom and its severity.
 *
 * - generateSymptomSummary - A function that generates the symptom summary.
 * - GenerateSymptomSummaryInput - The input type for the generateSymptomSummary function.
 * - GenerateSymptomSummaryOutput - The return type for the generateSymptomSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSymptomSummaryInputSchema = z.object({
  symptom: z.string().describe('The symptom being experienced.'),
  severity: z
    .number()
    .min(1)
    .max(10)
    .describe('The severity of the symptom on a scale of 1 to 10.'),
});
export type GenerateSymptomSummaryInput = z.infer<typeof GenerateSymptomSummaryInputSchema>;

const GenerateSymptomSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the symptom and its severity.'),
});
export type GenerateSymptomSummaryOutput = z.infer<typeof GenerateSymptomSummaryOutputSchema>;

export async function generateSymptomSummary(
  input: GenerateSymptomSummaryInput
): Promise<GenerateSymptomSummaryOutput> {
  return generateSymptomSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSymptomSummaryPrompt',
  input: {schema: GenerateSymptomSummaryInputSchema},
  output: {schema: GenerateSymptomSummaryOutputSchema},
  prompt: `You are a medical summarization expert.  Create a concise summary (2 sentences max) of the following symptom and its severity, suitable for communicating to a healthcare provider.

Symptom: {{{symptom}}}
Severity (1-10): {{{severity}}}`,
});

const generateSymptomSummaryFlow = ai.defineFlow(
  {
    name: 'generateSymptomSummaryFlow',
    inputSchema: GenerateSymptomSummaryInputSchema,
    outputSchema: GenerateSymptomSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
