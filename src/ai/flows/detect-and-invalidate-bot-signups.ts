'use server';

/**
 * @fileOverview An AI agent that detects and invalidates bot-generated signups.
 *
 * - detectAndInvalidateBotSignups - A function that handles the bot detection and invalidation process.
 * - DetectBotInput - The input type for the detectAndInvalidateBotSignups function.
 * - DetectBotOutput - The return type for the detectAndInvalidateBotSignups function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectBotInputSchema = z.object({
  name: z.string().describe('The name of the user.'),
  mobile: z.string().describe('The mobile number of the user.'),
  shareCount: z.number().describe('The number of shares associated with the user.'),
  referralLinks: z.array(z.string()).describe('The referral links used by the user.'),
  geographicArea: z.string().optional().describe('The geographic area of the user, if available.'),
});
export type DetectBotInput = z.infer<typeof DetectBotInputSchema>;

const DetectBotOutputSchema = z.object({
  isBot: z.boolean().describe('Whether or not the signup is likely from a bot.'),
  reason: z.string().optional().describe('The reason for the bot detection, if any.'),
});
export type DetectBotOutput = z.infer<typeof DetectBotOutputSchema>;

export async function detectAndInvalidateBotSignups(input: DetectBotInput): Promise<DetectBotOutput> {
  return detectBotFlow(input);
}

const detectBotPrompt = ai.definePrompt({
  name: 'detectBotPrompt',
  input: {schema: DetectBotInputSchema},
  output: {schema: DetectBotOutputSchema},
  prompt: `You are an AI assistant specializing in detecting bot-generated signups for a giveaway campaign.

  Analyze the following user data to determine if the signup is likely from a bot. Consider factors such as the number of shares, referral links, and geographic area, if provided.  Also, if there is an unlikely surge in signups from the same geographical area make exceptions.

  Name: {{{name}}}
  Mobile Number: {{{mobile}}}
  Share Count: {{{shareCount}}}
  Referral Links: {{#each referralLinks}}{{{this}}} {{/each}}
  Geographic Area: {{{geographicArea}}}

  Provide a JSON output indicating whether the signup is from a bot and the reason for the determination.
  `,
});

const detectBotFlow = ai.defineFlow(
  {
    name: 'detectBotFlow',
    inputSchema: DetectBotInputSchema,
    outputSchema: DetectBotOutputSchema,
  },
  async input => {
    const {output} = await detectBotPrompt(input);
    return output!;
  }
);
