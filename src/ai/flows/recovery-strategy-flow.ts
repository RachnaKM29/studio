
'use server';
/**
 * @fileOverview This file implements a Genkit flow to suggest the best recovery strategy
 * for a user's digital identity based on their current guardian network.
 *
 * - suggestRecoveryStrategy - Orchestrates the recovery strategy suggestion.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RecoveryStrategyInputSchema = z.object({
  guardianCount: z.number().describe('Number of guardians currently linked to the wallet.'),
  guardianTypes: z.array(z.string()).describe('Types of guardians (e.g., "Personal", "Institutional").'),
  hasInstitutionalGuardian: z.boolean().describe('Whether the user has at least one official/institutional guardian.'),
});
export type RecoveryStrategyInput = z.infer<typeof RecoveryStrategyInputSchema>;

const RecoveryStrategyOutputSchema = z.object({
  readinessScore: z.number().min(0).max(100).describe('A score from 0-100 indicating how "ready" the user is for device loss.'),
  recommendation: z.string().describe('A primary recommendation for the user.'),
  riskFactors: z.array(z.string()).describe('List of risks identified in the current setup.'),
  suggestedAction: z.string().describe('A specific next step the user should take.'),
});
export type RecoveryStrategyOutput = z.infer<typeof RecoveryStrategyOutputSchema>;

export async function suggestRecoveryStrategy(input: RecoveryStrategyInput): Promise<RecoveryStrategyOutput> {
  return recoveryStrategyFlow(input);
}

const recoveryStrategyPrompt = ai.definePrompt({
  name: 'recoveryStrategyPrompt',
  input: { schema: RecoveryStrategyInputSchema },
  output: { schema: RecoveryStrategyOutputSchema },
  prompt: `You are an expert in decentralized identity and social recovery. Your goal is to assess a user's "Guardian Network" and provide a safety rating.

Current Setup:
- Number of Guardians: {{{guardianCount}}}
- Types: {{#each guardianTypes}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Has NGO/Official Guardian: {{#if hasInstitutionalGuardian}}Yes{{else}}No{{/if}}

Social recovery works best with at least 3 guardians (2-of-3 threshold). It is highly recommended to have at least one "Institutional" guardian (like UNHCR or an NGO) because they are always available and have high authority.

Based on this, evaluate the user's readiness for losing their device.
- If they have < 3 guardians, the score should be lower.
- If they have no Institutional guardians, highlight the risk of personal contacts being unreachable.
- Provide a clear readinessScore (0-100), identify riskFactors, and give a specific suggestedAction.

Be empathetic but clear about the risks of identity loss.`,
});

const recoveryStrategyFlow = ai.defineFlow(
  {
    name: 'recoveryStrategyFlow',
    inputSchema: RecoveryStrategyInputSchema,
    outputSchema: RecoveryStrategyOutputSchema,
  },
  async (input) => {
    const { output } = await recoveryStrategyPrompt(input);
    return output!;
  },
);
