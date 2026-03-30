/** Override with ANTHROPIC_MODEL in .env (e.g. claude-sonnet-4-20250514). */
export const ANTHROPIC_MODEL =
  process.env.ANTHROPIC_MODEL?.trim() || 'claude-3-5-sonnet-20241022'
