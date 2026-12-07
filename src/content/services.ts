export type StoryId = "web" | "automation" | "seo" | "ads" | "social" | "brand";

/**
 * Order of services on the page. The text for each one (title, description,
 * story caption) lives in src/i18n/dictionaries.ts, per language.
 */
export const services: StoryId[] = ["web", "automation", "seo", "ads", "social", "brand"];
