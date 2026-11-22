export type Verdict = "Verified" | "Misleading" | "Unverified";
export type Case = {
  id: string;
  title: string;
  category: string;
  status: Verdict;
  date: string;
  context: string;
  source?: number;
  local?: boolean;
};
export const sources = [
  {
    name: "ISRO",
    domain: "isro.gov.in",
    type: "Government announcement",
    url: "https://www.isro.gov.in/Chandrayaan3_Details.html",
    date: "2023-08-23",
    passage:
      "Chandrayaan-3 demonstrated a safe and soft landing on the lunar surface.",
    relation: "Supporting evidence",
  },
  {
    name: "NASA Science",
    domain: "science.nasa.gov",
    type: "Agency reference",
    url: "https://science.nasa.gov/moon/facts/",
    date: "Reference page",
    passage:
      "The Moon rotates at the same rate it orbits Earth. Both its near and far sides receive sunlight.",
    relation: "Contradicting evidence",
  },
  {
    name: "NOAA",
    domain: "oceanservice.noaa.gov",
    type: "Government reference",
    url: "https://oceanservice.noaa.gov/facts/coral_bleach.html",
    date: "Reference page",
    passage:
      "Bleached coral is not dead. It can survive a bleaching event but is under stress.",
    relation: "Contradicting evidence",
  },
];
export const initialCases: Case[] = [
  {
    id: "BN-1248",
    title: "Chandrayaan-3 successfully landed on the Moon",
    category: "Space & science",
    status: "Verified",
    date: "2026-11-22",
    context:
      "Mission documentation supports the landing. The date of this case is the archive review date, not the date of the lunar landing.",
    source: 0,
  },
  {
    id: "BN-1247",
    title: "The far side of the Moon is always dark",
    category: "Space & science",
    status: "Misleading",
    date: "2026-11-21",
    context: "The far side faces away from Earth, not away from the Sun.",
    source: 1,
  },
  {
    id: "BN-1246",
    title: "Viral photograph shows a newly discovered island",
    category: "Environment",
    status: "Unverified",
    date: "2026-11-20",
    context:
      "No original image or location has been supplied. Publication history and provenance are needed.",
  },
  {
    id: "BN-1245",
    title: "All bleached coral is already dead",
    category: "Environment",
    status: "Misleading",
    date: "2026-11-19",
    context:
      "Bleaching is a stress response. Recovery is possible when conditions improve.",
    source: 2,
  },
];
export const categories = [
  "Space & science",
  "Environment",
  "Politics",
  "Technology",
  "Public health",
  "Other",
];
export const color: Record<Verdict, string> = {
  Verified: "#31cf9a",
  Misleading: "#f47881",
  Unverified: "#efb84f",
};
export const steps = [
  "Claim received",
  "Claim decomposition",
  "Evidence search",
  "Source analysis",
  "Verdict generation",
];
export function decompose(text: string) {
  return text
    .split(/(?<=[.!?])\s+|;\s*|\n+/)
    .map((x) => x.trim())
    .filter(Boolean);
}
export function exportCase(c: Case) {
  const a = document.createElement("a");
  const url = URL.createObjectURL(
    new Blob(
      [
        JSON.stringify(
          {
            ...c,
            subclaims: decompose(c.title),
            reference: c.source == null ? null : sources[c.source],
          },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    ),
  );
  a.href = url;
  a.download = c.id + "-report.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
