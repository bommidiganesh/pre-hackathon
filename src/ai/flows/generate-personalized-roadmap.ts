'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate a personalized learning roadmap for users in STEM,
 * based on their identified skill gaps. It takes the user's current skills and desired career path as input,
 * identifies skill gaps, and provides a roadmap with relevant resources.
 *
 * @exports generatePersonalizedRoadmap - The main function to generate the personalized roadmap.
 * @exports PersonalizedRoadmapInput - The input type for the generatePersonalizedRoadmap function.
 * @exports PersonalizedRoadmapOutput - The output type for the generatePersonalizedRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the personalized roadmap generation
const PersonalizedRoadmapInputSchema = z.object({
  userSkills: z.array(z.string()).describe('A list of the user\'s current skills.'),
  careerPath: z.string().describe('The desired career path for the user.'),
  skillGaps: z.array(z.string()).describe('A list of skill gaps between the user\'s current skills and those required for the desired career path.'),
});
export type PersonalizedRoadmapInput = z.infer<typeof PersonalizedRoadmapInputSchema>;

// Define the output schema for the personalized roadmap generation
const PersonalizedRoadmapOutputSchema = z.object({
  learningRoadmap: z.string().describe('A personalized learning roadmap with resources to bridge the skill gaps.'),
});
export type PersonalizedRoadmapOutput = z.infer<typeof PersonalizedRoadmapOutputSchema>;

// Exported function to generate the personalized roadmap
export async function generatePersonalizedRoadmap(input: PersonalizedRoadmapInput): Promise<PersonalizedRoadmapOutput> {
  return generatePersonalizedRoadmapFlow(input);
}

// Define the prompt for generating the personalized learning roadmap
const personalizedRoadmapPrompt = ai.definePrompt({
  name: 'personalizedRoadmapPrompt',
  input: {schema: PersonalizedRoadmapInputSchema},
  output: {schema: PersonalizedRoadmapOutputSchema},
  prompt: `You are an AI career coach specializing in STEM fields. Your task is to generate a personalized learning roadmap for a user based on their current skills, desired career path, and identified skill gaps.

User's Current Skills: {{#if userSkills}}{{#each userSkills}}- {{{this}}}\n{{/each}}{{else}}None listed{{/if}}
Desired Career Path: {{{careerPath}}}
Skill Gaps: {{#if skillGaps}}{{#each skillGaps}}- {{{this}}}\n{{/each}}{{else}}No skill gaps identified{{/if}}

Based on this information, create a detailed learning roadmap that includes specific resources such as online courses, articles, projects, and communities. The roadmap should be structured in a way that allows the user to systematically bridge their skill gaps and achieve their career goals. Be succinct. Use markdown formatting.
`,
});

// Define the Genkit flow for generating the personalized learning roadmap
const generatePersonalizedRoadmapFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedRoadmapFlow',
    inputSchema: PersonalizedRoadmapInputSchema,
    outputSchema: PersonalizedRoadmapOutputSchema,
  },
  async input => {
    const {output} = await personalizedRoadmapPrompt(input);
    return output!;
  }
);
