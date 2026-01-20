'use server';

/**
 * @fileOverview A skill gap analysis AI agent.
 *
 * - analyzeSkillGaps - A function that handles the skill gap analysis process.
 * - AnalyzeSkillGapsInput - The input type for the analyzeSkillGaps function.
 * - AnalyzeSkillGapsOutput - The return type for the analyzeSkillGaps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSkillGapsInputSchema = z.object({
  userSkills: z.string().describe('The current skills of the user.'),
  careerPathRequirements: z
    .string()
    .describe('The skills required for the predicted career paths.'),
});
export type AnalyzeSkillGapsInput = z.infer<typeof AnalyzeSkillGapsInputSchema>;

const AnalyzeSkillGapsOutputSchema = z.object({
  skillGaps: z
    .string()
    .describe(
      'A comma-separated list of the key skill gaps between the user skills and the career path requirements.'
    ),
});
export type AnalyzeSkillGapsOutput = z.infer<typeof AnalyzeSkillGapsOutputSchema>;

export async function analyzeSkillGaps(input: AnalyzeSkillGapsInput): Promise<AnalyzeSkillGapsOutput> {
  return analyzeSkillGapsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSkillGapsPrompt',
  input: {schema: AnalyzeSkillGapsInputSchema},
  output: {schema: AnalyzeSkillGapsOutputSchema},
  prompt: `You are an expert career advisor specializing in STEM fields.

You will analyze the skill gaps between the user's current skills and the requirements for their desired career path.

User's current skills: {{{userSkills}}}
Career path requirements: {{{careerPathRequirements}}}

Based on this information, provide a comma-separated list of the key skill gaps. Do not provide any other text or explanation, just the comma-separated list.
`,
});

const analyzeSkillGapsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillGapsFlow',
    inputSchema: AnalyzeSkillGapsInputSchema,
    outputSchema: AnalyzeSkillGapsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
