'use server';
/**
 * @fileOverview This file implements a Genkit flow to provide clear, easy-to-understand explanations of a user's trust score,
 * including its calculation, contributing factors, and suggestions for improvement.
 *
 * - explainTrustScore - A function that orchestrates the explanation of the trust score.
 * - ExplainTrustScoreInput - The input type for the explainTrustScore function.
 * - ExplainTrustScoreOutput - The return type for the explainTrustScore function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExplainTrustScoreInputSchema = z.object({
  currentTrustScore: z.number().describe("The user's current trust score, a numerical value."),
  credentials: z.array(z.object({
    type: z.string().describe('The type of verifiable credential (e.g., "Education", "Employment", "NGO Sponsorship").'),
    issuer: z.string().describe('The issuer of the credential (e.g., "UNHCR", "Red Cross", "Local School").'),
    status: z.string().describe('The status of the credential (e.g., "Verified", "Pending", "Expired").'),
    contributionToScore: z.number().describe('The numerical impact of this credential on the trust score (can be positive or negative).'),
  })).describe('A list of verifiable credentials held by the user, contributing to their trust score.'),
  activities: z.array(z.object({
    type: z.string().describe('The type of activity that influences the trust score (e.g., "Community Service", "Skills Training", "Digital Literacy Course").'),
    description: z.string().describe('A brief description of the activity.'),
    date: z.string().describe('The date the activity was completed or recorded.'),
    contributionToScore: z.number().describe('The numerical impact of this activity on the trust score (can be positive or negative).'),
  })).describe('A list of user activities that contribute to their trust score.'),
});
export type ExplainTrustScoreInput = z.infer<typeof ExplainTrustScoreInputSchema>;

const ExplainTrustScoreOutputSchema = z.object({
  explanation: z.string().describe('A clear, easy-to-understand explanation of the trust score calculation and its contributing factors.'),
  factorsBreakdown: z.array(z.object({
    name: z.string().describe('Name of the factor (e.g., "Verified Credentials", "Community Engagement").'),
    impact: z.string().describe('Description of how this factor impacts the score (e.g., "Positive: +50", "Negative: -10").'),
  })).describe('A breakdown of key factors and their individual impact on the trust score.'),
  suggestionsForImprovement: z.array(z.string().describe('A suggestion for an action the user can take to improve their trust score.')).describe('Actionable suggestions for the user to enhance their trust score.'),
});
export type ExplainTrustScoreOutput = z.infer<typeof ExplainTrustScoreOutputSchema>;

export async function explainTrustScore(input: ExplainTrustScoreInput): Promise<ExplainTrustScoreOutput> {
  return explainTrustScoreFlow(input);
}

const explainTrustScorePrompt = ai.definePrompt({
  name: 'explainTrustScorePrompt',
  input: { schema: ExplainTrustScoreInputSchema },
  output: { schema: ExplainTrustScoreOutputSchema },
  prompt: `You are an AI assistant specialized in explaining complex scoring systems in a clear and empathetic way for individuals who may have low literacy. Your task is to explain a user's digital identity trust score.

The user's current trust score is: {{{currentTrustScore}}}

Here are the verifiable credentials contributing to their score:
{{#if credentials}}
{{#each credentials}}
- Type: {{{this.type}}}, Issuer: {{{this.issuer}}}, Status: {{{this.status}}}, Contribution: {{{this.contributionToScore}}} points.
{{/each}}
{{else}}
No verifiable credentials provided.
{{/if}}

Here are the activities contributing to their score:
{{#if activities}}
{{#each activities}}
- Type: {{{this.type}}}, Description: {{{this.description}}}, Date: {{{this.date}}}, Contribution: {{{this.contributionToScore}}} points.
{{/each}}
{{else}}
No activities provided.
{{/if}}

Based on this information, provide a detailed but easy-to-understand explanation of the user's trust score.

Your explanation should:
1. Clearly state the current score.
2. Explain how different types of credentials and activities influence the score (e.g., verified documents add to the score, expired ones might reduce it).
3. Provide a 'Factors Breakdown' listing the main categories that contribute to the score and their overall impact (e.g., "Verified Credentials: High Positive Impact", "Community Engagement: Moderate Positive Impact").
4. Offer specific, actionable suggestions on how the user can improve their trust score by acquiring new credentials or engaging in activities.

Ensure the language is simple, clear, and avoids jargon. Focus on helpfulness and empowerment.`,
});

const explainTrustScoreFlow = ai.defineFlow(
  {
    name: 'explainTrustScoreFlow',
    inputSchema: ExplainTrustScoreInputSchema,
    outputSchema: ExplainTrustScoreOutputSchema,
  },
  async (input) => {
    const { output } = await explainTrustScorePrompt(input);
    return output!;
  },
);
