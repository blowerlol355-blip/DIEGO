export const social = [
  { url: "mailto:biegobosques3457@gmail.com", name: "mail" },
  { url: "https://www.instagram.com/", name: "instagram" },
  { url: "https://www.linkedin.com/", name: "linkedin" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
