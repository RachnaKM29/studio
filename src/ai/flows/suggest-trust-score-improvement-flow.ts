'use server';
/**
 * @fileOverview This file implements a Genkit flow to suggest personalized actions
 * to improve a user's trust score based on their current profile and credentials.
 *
 * - suggestTrustScoreImprovement - A function that suggests actions to improve a user's trust score.
 * - SuggestTrustScoreImprovementInput - The input type for the suggestTrustScoreImprovement function.
 * - SuggestTrustScoreImprovementOutput - The return type for the suggestTrustScoreImprovement function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestTrustScoreImprovementInputSchema = z.object({
  userId: z.string().describe('The unique identifier of the user.'),
  currentTrustScore: z.number().min(0).max(100).describe('The user\'s current trust score (0-100).'),
  verifiedCredentials: z.array(z.string()).describe('A list of names of credentials that have been successfully verified.'),
  pendingCredentials: z.array(z.string()).describe('A list of names of credentials that are awaiting verification.'),
  unverifiedCredentials: z.array(z.string()).describe('A list of names of credentials the user possesses but has not yet submitted for verification.'),
  recentActivity: z.array(z.string()).describe('A brief summary of the user\'s recent activities that might affect their trust score.'),
});
export type SuggestTrustScoreImprovementInput = z.infer<typeof SuggestTrustScoreImprovementInputSchema>;

const SuggestTrustScoreImprovementOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of actionable suggestions for the user to improve their trust score.'),
  explanation: z.string().describe('A brief explanation of how the suggestions are tailored to the user\'s profile.'),
});
export type SuggestTrustScoreImprovementOutput = z.infer<typeof SuggestTrustScoreImprovementOutputSchema>;

export async function suggestTrustScoreImprovement(
  input: SuggestTrustScoreImprovementInput
): Promise<SuggestTrustScoreImprovementOutput> {
  return suggestTrustScoreImprovementFlow(input);
}

const trustScorePrompt = ai.definePrompt({
  name: 'trustScoreImprovementPrompt',
  input: { schema: SuggestTrustScoreImprovementInputSchema },
  output: { schema: SuggestTrustScoreImprovementOutputSchema },
  prompt: `You are an AI assistant designed to help users improve their digital identity trust score.
This score is built from verifiable credentials and positive activity within the SovereignID system.

Based on the user's current profile and credentials, provide concrete, actionable suggestions
for how they can improve their trust score. Also, provide a short explanation for these suggestions.

User ID: {{{userId}}}
Current Trust Score: {{{currentTrustScore}}}

Verified Credentials:
{{#if verifiedCredentials}}
  {{#each verifiedCredentials}}
    - {{{this}}}
  {{/each}}
{{else}}
  None
{{/if}}

Pending Credentials:
{{#if pendingCredentials}}
  {{#each pendingCredentials}}
    - {{{this}}}
  {{/each}}
{{else}}
  None
{{/if}}

Unverified Credentials (possessed but not submitted):
{{#if unverifiedCredentials}}
  {{#each unverifiedCredentials}}
    - {{{this}}}
  {{/each}}
{{else}}
  None
{{/if}}

Recent Activity:
{{#if recentActivity}}
  {{#each recentActivity}}
    - {{{this}}}
  {{/each}}
{{else}}
  None
{{/if}}

Provide your response in JSON format, containing a 'suggestions' array of strings and an 'explanation' string.`,
});

const suggestTrustScoreImprovementFlow = ai.defineFlow(
  {
    name: 'suggestTrustScoreImprovementFlow',
    inputSchema: SuggestTrustScoreImprovementInputSchema,
    outputSchema: SuggestTrustScoreImprovementOutputSchema,
  },
  async (input) => {
    const { output } = await trustScorePrompt(input);
    return output!;
  }
);
