/**
 * Host side of dsh-warm-white.
 *
 * The whole palette is a browser concern: it is applied through the theme service in `client.js`,
 * which swaps a set of computed colour tokens for warm ones. Nothing on the Host reads files, opens
 * routes or persists settings, so this entry deliberately does nothing beyond existing.
 *
 * It exists because a bundle patch inserts a plugin row that resolves to this package's main
 * export; the row is also what makes the browser half load.
 */

/** No-op: registering the row is the entire Host-side job. */
export function apply() {}