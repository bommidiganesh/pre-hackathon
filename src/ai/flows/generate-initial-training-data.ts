'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate initial training data for the ML model.
 *
 * It uses a prompt to generate a dataset of women in STEM and their career paths.
 * The flow takes a description of the desired dataset as input and returns the generated dataset as a string.
 *
 * @exports generateInitialTrainingData - The function to trigger the data generation flow.
 * @exports GenerateInitialTrainingDataInput - The input type for the generateInitialTrainingData function.
 * @exports GenerateInitialTrainingDataOutput - The output type for the generateInitialTrainingData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialTrainingDataInputSchema = z.object({
  datasetDescription: z
    .string()
    .describe(
      'A description of the desired dataset, including the number of data points, the range of STEM fields to cover, and any specific career paths to include.'
    ),
});
export type GenerateInitialTrainingDataInput = z.infer<typeof GenerateInitialTrainingDataInputSchema>;

const GenerateInitialTrainingDataOutputSchema = z.object({
  trainingData: z
    .string()
    .describe(
      'A string containing the generated training data, preferably in CSV format.'
    ),
});
export type GenerateInitialTrainingDataOutput = z.infer<typeof GenerateInitialTrainingDataOutputSchema>;

export async function generateInitialTrainingData(
  input: GenerateInitialTrainingDataInput
): Promise<GenerateInitialTrainingDataOutput> {
  return generateInitialTrainingDataFlow(input);
}

const generateInitialTrainingDataPrompt = ai.definePrompt({
  name: 'generateInitialTrainingDataPrompt',
  input: {schema: GenerateInitialTrainingDataInputSchema},
  output: {schema: GenerateInitialTrainingDataOutputSchema},
  prompt: `You are an expert in generating training data for machine learning models, especially for career paths of women in STEM.

  Based on the description, generate a dataset that can be used to train a Random Forest Classifier model.
  The dataset should include features like STEM background, interests, experience, and the corresponding career paths.
  Return the dataset in CSV format.

  Description: {{{datasetDescription}}}

  Ensure that the generated data is diverse and representative of various STEM fields and career paths.
  The CSV data should have a header row that describes the column data.
  The CSV data should not contain an index column.
  `,
});

const generateInitialTrainingDataFlow = ai.defineFlow(
  {
    name: 'generateInitialTrainingDataFlow',
    inputSchema: GenerateInitialTrainingDataInputSchema,
    outputSchema: GenerateInitialTrainingDataOutputSchema,
  },
  async input => {
    const {output} = await generateInitialTrainingDataPrompt(input);
    return output!;
  }
);

