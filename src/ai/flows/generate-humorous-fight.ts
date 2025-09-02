'use server';

/**
 * @fileOverview Generates humorous fight scenarios incorporating popular memes.
 *
 * - generateHumorousFight - A function that generates a humorous fight scenario.
 * - GenerateHumorousFightInput - The input type for the generateHumorousFight function.
 * - GenerateHumorousFightOutput - The return type for the generateHumorousFight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHumorousFightInputSchema = z.object({
  player1Name: z.string().describe('Name of player 1'),
  player2Name: z.string().describe('Name of player 2'),
  memeContext: z.string().optional().describe('Optional context or theme for the meme incorporation.'),
});
export type GenerateHumorousFightInput = z.infer<typeof GenerateHumorousFightInputSchema>;

const GenerateHumorousFightOutputSchema = z.object({
  fightScenario: z.string().describe('A humorous fight scenario incorporating elements of popular memes.'),
});
export type GenerateHumorousFightOutput = z.infer<typeof GenerateHumorousFightOutputSchema>;

export async function generateHumorousFight(input: GenerateHumorousFightInput): Promise<GenerateHumorousFightOutput> {
  return generateHumorousFightFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHumorousFightPrompt',
  input: {schema: GenerateHumorousFightInputSchema},
  output: {schema: GenerateHumorousFightOutputSchema},
  prompt: `You are a creative writer specializing in generating light-hearted and funny fight scenarios between two players.

  Incorporate elements from popular memes to make the battles more engaging and entertaining.

  Player 1: {{{player1Name}}}
  Player 2: {{{player2Name}}}

  {% if memeContext %} Meme Context: {{{memeContext}}} {% endif %}

  Generate a short, humorous fight scenario between these two players, using funny occurrences and meme references.
  The fight scenarios should be creative, unexpected, and laugh-out-loud funny.
  `,
});

const generateHumorousFightFlow = ai.defineFlow(
  {
    name: 'generateHumorousFightFlow',
    inputSchema: GenerateHumorousFightInputSchema,
    outputSchema: GenerateHumorousFightOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
