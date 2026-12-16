import type { CollectionEntry } from "astro:content";

type ProjectData = CollectionEntry<"projects">["data"];

/**
 * The custom properties that give a project its colours, for its row and for
 * its bar in the stack. Muted text and lines are mixed from the project's ink
 * and background, so a project only names two colours.
 */
export function projectStyle({ accent, colors }: ProjectData) {
    return {
        ...(accent && { "--color-accent": accent }),
        ...(colors && {
            "--color-bg": colors.bg,
            "--color-ink": colors.ink,
            "--color-ink-muted": `color-mix(in srgb, ${colors.ink} 80%, ${colors.bg})`,
            "--color-line": `color-mix(in srgb, ${colors.ink} 45%, ${colors.bg})`,
        }),
    };
}
