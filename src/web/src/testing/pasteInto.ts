import userEvent from '@testing-library/user-event'

/**
 * Fills a field in one input event instead of one per character.
 *
 * For tests where the value is only setup. userEvent.type re-renders the screen on every
 * keystroke, and that is the cost that crosses the 5s timeout when workers compete for cores
 * (#167). Where a test covers what a field does while someone types in it (a draft saved, a
 * message cleared, weight and reps entry), use userEvent.type.
 *
 * Inserts at the cursor, as a paste does, so clear a filled field first.
 */
export async function pasteInto(field: HTMLElement, text: string) {
  await userEvent.click(field)
  await userEvent.paste(text)
}
