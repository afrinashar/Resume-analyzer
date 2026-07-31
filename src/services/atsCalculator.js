import { COMMON_KEYWORDS } from "../utils/keywords.js";

export function calculateAtsScore(text = "", role = "") {
  const lowered = text.toLowerCase();
  const roleWords = role.toLowerCase().split(/\s+/).filter((word) => word.length > 2);
  const matched = COMMON_KEYWORDS.filter((keyword) => lowered.includes(keyword.toLowerCase()));
  const roleMatches = roleWords.filter((word) => lowered.includes(word));

  let score = 58;
  score += matched.length * 3;
  score += roleMatches.length * 4;
  if (lowered.includes("experience")) score += 6;
  if (lowered.includes("project")) score += 4;
  if (lowered.includes("achievement") || lowered.includes("accomplishment")) score += 4;
  if (lowered.includes("team")) score += 2;
  if (lowered.includes("lead")) score += 2;

  return Math.min(96, Math.max(40, score));
}

export function getKeywordCoverage(text = "", role = "") {
  const lowered = text.toLowerCase();
  const roleWords = role.toLowerCase().split(/\s+/).filter((word) => word.length > 2);
  const keywords = [...new Set([...roleWords, ...COMMON_KEYWORDS])];
  return keywords
    .map((keyword) => ({ keyword, coverage: lowered.includes(keyword.toLowerCase()) ? 100 : 0 }))
    .slice(0, 10)
}

export function getResumeMetrics(text = "") {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const sections = ["experience", "education", "skills", "projects", "summary"]
    .filter((section) => text.toLowerCase().includes(section));

  return {
    words,
    sections: sections.length,
    quantifiedBullets: (text.match(/\b\d+%?|\$\d+[kKmM]?\b/g) || []).length,
  };
}
