import { z } from "zod";
export const sections = {
  profile: "Profile",
  skills: "Skills",
  projects: "Projects",
  experience: "Experience",
  research: "Research",
  about: "About me",
  journey: "My journey",
  football: "Football & refereeing",
  leadership: "Leadership",
  achievements: "Achievements",
  "beyond-engineering": "Beyond engineering",
  now: "Now",
  vision: "Vision",
  reflections: "Reflections",
  media: "Gallery",
  resume: "Résumés",
};
export const pages = {
  ...sections,
  engineering: "Engineering",
  recruiter: "Recruiter view",
  contact: "Contact",
};
export const tracks = {
  all: "All engineering",
  software: "Software & AI",
  hardware: "Electronics & hardware",
};
export const slug = z.string().regex(/^[a-z0-9][a-z0-9-]{0,75}$/);
const field = z.string().trim().max(350).default("");
export const schema = z.object({
  id: slug,
  section: z.enum(
    Object.keys(sections) as [
      keyof typeof sections,
      ...(keyof typeof sections)[],
    ],
  ),
  title: z.string().trim().min(1).max(130),
  body: z.string().trim().max(5000).default(""),
  label: field,
  track: z.enum(["all", "software", "hardware"]).default("all"),
  role: field,
  stack: field,
  flow: field,
  status: field,
  link: z
    .union([z.literal(""), z.url({ protocol: /^https$/ }).max(400)])
    .default(""),
  related: field,
  date: field,
  source: field,
  order: z.coerce.number().int().min(0).max(10000).default(50),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
});
export type Entry = z.infer<typeof schema>;
export const github = "https://github.com/Swanand08";
export const linkedin = "https://www.linkedin.com/in/swanand-nalawade/";
export const email = "swanandnalawade06@gmail.com";
export const pathFor = (e: Entry) =>
  e.section === "projects"
    ? "/projects/" + e.id
    : e.section === "skills"
      ? e.track === "all"
        ? "/engineering"
        : "/engineering/" + e.track
      : e.section === "profile"
        ? "/"
        : "/" + e.section;
export const asset = (e: Entry) => "/media/" + e.id;
