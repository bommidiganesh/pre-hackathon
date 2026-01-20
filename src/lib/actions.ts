// @ts-nocheck
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { analyzeSkillGaps as analyzeSkillGapsFlow, AnalyzeSkillGapsInput } from '@/ai/flows/analyze-skill-gaps';
import { generatePersonalizedRoadmap as generatePersonalizedRoadmapFlow, PersonalizedRoadmapInput } from '@/ai/flows/generate-personalized-roadmap';

const CareerRequirementsOutputSchema = z.object({
  requirements: z.string().describe('A comma-separated string of skills.'),
});

// This is a workaround to generate requirements for a career path, as it's a missing piece in the provided flows.
// In a real scenario, this might be part of the ML model output or a database.
export async function getCareerRequirements(career: string): Promise<string> {
    try {
        const getRequirementsPrompt = ai.definePrompt({
            name: `getRequirementsFor${career.replace(/[^a-zA-Z0-9]/g, '')}`, // Dynamic name to avoid conflicts
            input: { schema: z.object({ career: z.string() }) },
            output: { schema: CareerRequirementsOutputSchema },
            prompt: `List the top 15 most important technical and soft skills required for a "{{career}}" role in the STEM field. Return as a comma-separated string. Be concise and specific.`,
        });

        const { output } = await getRequirementsPrompt({ career });
        return output!.requirements;
    } catch (error) {
        console.error(`Error getting career requirements for ${career}:`, error);
        // Fallback with a generic set of skills
        return "Problem Solving, Critical Thinking, Communication, Teamwork, Python, SQL, Data Analysis, Machine Learning Fundamentals, Project Management";
    }
}

export async function analyzeSkillGaps(input: AnalyzeSkillGapsInput) {
    try {
        const result = await analyzeSkillGapsFlow(input);
        return result;
    } catch (error) {
        console.error('Error in analyzeSkillGaps action:', error);
        throw new Error("Failed to analyze skill gaps.");
    }
}

export async function generatePersonalizedRoadmap(input: PersonalizedRoadmapInput) {
    try {
        const result = await generatePersonalizedRoadmapFlow(input);
        return result;
    } catch (error) {
        console.error('Error in generatePersonalizedRoadmap action:', error);
        throw new Error("Failed to generate personalized roadmap.");
    }
}
