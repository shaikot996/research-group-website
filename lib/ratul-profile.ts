export type RatulSource = { label: string; url: string };
export type RatulProfile = {
  name: string;
  role: string;
  position: string;
  affiliation: string;
  email: string | null;
  website: string | null;
  inspire: string;
  bio: string;
  interests: string[];
  research: string;
  supervision: string;
  publicationsNote: string;
  sources: RatulSource[];
};

const KEYS = new Set([
  "NAME", "SAM PROFILE ROLE", "CURRENT POSITION", "AFFILIATION",
  "EMAIL", "PERSONAL WEBSITE", "INSPIRE-HEP", "ABOUT ME",
  "RESEARCH INTERESTS", "CURRENT RESEARCH / PROJECTS",
]);

/** Named headings are editable in the source Google Doc. Editorial notes never ship. */
export function parseRatulProfileDoc(raw: string): RatulProfile {
  const sections: Record<string, string[]> = {};
  let heading = "";
  for (const line of raw.replace(/\r/g, "").split("\n")) {
    const trimmed = line.trim();
    if (KEYS.has(trimmed.toUpperCase())) {
      heading = trimmed.toUpperCase();
      sections[heading] ||= [];
    } else if (/^SECTION:\s*/i.test(trimmed)) {
      heading = trimmed.replace(/^SECTION:\s*/i, "").trim().toUpperCase();
      sections[heading] ||= [];
    } else if (heading && trimmed) {
      sections[heading].push(trimmed);
    }
  }
  const lines = (key: string) => sections[key] || [];
  const first = (key: string) => lines(key)[0] || "";
  const text = (key: string) => lines(key).join("\n");
  const name = first("NAME");
  const inspire = first("INSPIRE-HEP");
  if (name !== "Ratul Mahanta" || !/^https:\/\/inspirehep\.net\/authors\/1744386(?:\/|\?.*)?$/.test(inspire)) {
    throw new Error("Unlisted collaborator source has an unexpected identity or INSPIRE author record.");
  }
  if (!text("ABOUT ME") || !text("CURRENT RESEARCH / PROJECTS")) {
    throw new Error("Incomplete Ratul Mahanta profile: ABOUT ME and research are mandatory.");
  }
  const sources: RatulSource[] = lines("VERIFICATION SOURCES").flatMap(row => {
    const m = row.match(/^(.+?):\s*(https:\/\/\S+)$/);
    return m ? [{label:m[1],url:m[2]}] : [];
  });
  return {
    name,
    role: first("SAM PROFILE ROLE") || "External Research Collaborator",
    position: first("CURRENT POSITION"),
    affiliation: first("AFFILIATION"),
    email: first("EMAIL") || null,
    website: first("PERSONAL WEBSITE") || null,
    inspire,
    bio: text("ABOUT ME"),
    interests: lines("RESEARCH INTERESTS"),
    research: text("CURRENT RESEARCH / PROJECTS"),
    supervision: text("UNDERGRADUATE SUPERVISION AND MENTORING"),
    publicationsNote: text("SCHOLARLY PUBLICATIONS"),
    sources
  };
}
