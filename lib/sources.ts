// The IFRS Foundation pages every fact on this site comes from.
// Each fact on the site points to one of these by its short name (S1, S2 ...).

export type SourceId = "S1" | "S2" | "S3" | "S4";

export const sources: Record<SourceId, { title: string; url: string }> = {
  S1: {
    title: "IFRS Foundation: IFRS 18 Presentation and Disclosure in Financial Statements (standard page)",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  S2: {
    title: "IFRS Foundation: Primary Financial Statements project page",
    url: "https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/",
  },
  S3: {
    title: "IFRS Foundation: IFRS 18 supporting materials",
    url: "https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/",
  },
  S4: {
    title: "IFRS Foundation: IFRS 18 Project Summary, April 2024 (PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
};
