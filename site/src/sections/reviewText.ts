/**
 * Prompts for the review helper. The helper never writes a review for the customer:
 * Google treats reviews written by the business (even as a "draft" the customer edits)
 * as fake engagement, and look-alike wording gets reviews filtered. Instead, the things a
 * customer taps turn into short questions that help them write in their own words.
 */

export const highlights: { label: string; ask: string }[] = [
  { label: 'Good fabric quality', ask: 'How did the fabric feel, and how has it held up?' },
  { label: 'Lots of variety', ask: 'Did you find what you were looking for? Was there enough to choose from?' },
  { label: 'Fair prices', ask: 'Did the price feel right for what you got?' },
  { label: 'Helpful staff', ask: 'How did the people at the shop help you?' },
  { label: 'Good wholesale rates', ask: 'How did the wholesale order go for your shop?' },
  { label: 'Quick service', ask: 'How long did it take to get what you needed?' },
  { label: 'Easy to find', ask: 'Was the shop easy to reach from where you were?' },
  { label: 'Open late', ask: 'Did the early or late timings help you?' },
]

/** Questions to think about, from what the customer tapped. Never review sentences. */
export function ideasFor(bought: string[], liked: string[]): string[] {
  const ideas: string[] = []
  if (bought.length) ideas.push(`What did you think of the ${bought.map((b) => b.toLowerCase()).join(', ')} you bought?`)
  for (const h of highlights) if (liked.includes(h.label)) ideas.push(h.ask)
  return ideas
}
