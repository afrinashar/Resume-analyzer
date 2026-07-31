export async function generateResumeInsights(text = "", role = "Frontend Developer") {
  if (!text) {
    return {
      score: 78,
      summary: `A polished resume with strong momentum for a ${role} role.`,
      suggestions: [
        "Add measurable outcomes to strengthen impact.",
        "Mention specific tools that align with the target job.",
      ],
      coverLetter: "I am excited to bring my experience and growth mindset to your team.",
    };
  }

  return {
    score: 82,
    summary: `The resume highlights relevant experience and technical strength for a ${role} role across ${Math.min(6, Math.max(2, Math.round(text.split(/\s+/).length / 80)))} key focus areas.`,
    suggestions: [
      `Include more ${role}-specific keywords and measurable outcomes.`,
      "Improve section ordering to emphasize the most relevant experience first.",
    ],
    coverLetter: `I am excited to apply for the ${role} position. My experience solving practical problems and collaborating with teams would allow me to contribute immediately while continuing to grow.`,
    role,
  };
}
