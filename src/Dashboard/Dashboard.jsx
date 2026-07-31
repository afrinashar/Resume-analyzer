import { motion } from "framer-motion";
import ProgressCircle from "../components/ProgressCircle.jsx";
import { calculateAtsScore, getKeywordCoverage, getResumeMetrics } from "../services/atsCalculator.js";
import { formatScore } from "../utils/helper.js";
import toast from "react-hot-toast";

export default function Dashboard({ resumeText, file, analysis, role, onReset }) {
  if (!resumeText) {
    return null;
  }

  const score = calculateAtsScore(resumeText, role);
  const keywords = getKeywordCoverage(resumeText, role);
  const metrics = getResumeMetrics(resumeText);
  const displayScore = Math.min(100, Math.max(40, Math.round((score + (analysis?.score ?? score)) / 2)));
  const summary = analysis?.summary || (resumeText.length > 260 ? `${resumeText.slice(0, 260)}...` : resumeText);
  const suggestions = analysis?.suggestions || [
    "Add measurable achievements and quantifiable results.",
    "Include tools and technologies that match the target role.",
    "Tighten the summary so the strongest qualifications come first.",
  ];
  const coverLetter = analysis?.coverLetter || "I am excited to apply my experience in a role where I can contribute quickly and keep growing.";

  const copyCoverLetter = async () => {
    try {
      await navigator.clipboard.writeText(coverLetter);
      toast.success("Cover letter copied.");
    } catch {
      toast.error("Copy is unavailable in this browser.");
    }
  };

  const downloadReport = () => {
    const report = `AI Resume Analyzer\n\nTarget role: ${role}\nATS score: ${displayScore}/100\nWord count: ${metrics.words}\nSections detected: ${metrics.sections}\nQuantified results: ${metrics.quantifiedBullets}\n\nSummary\n${summary}\n\nSuggestions\n${suggestions.map((item) => `- ${item}`).join("\n")}\n\nCover letter\n${coverLetter}`;
    const url = URL.createObjectURL(new Blob([report], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "resume-analysis.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 space-y-6"
    >
      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-400">Analysis ready</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{file?.name ?? "Resume analysis"}</h2>
            <p className="mt-2 text-sm text-slate-400">Targeting: <span className="text-cyan-300">{role}</span></p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={downloadReport} className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800">Download report</button>
            <button onClick={onReset} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white transition hover:bg-indigo-500">New analysis</button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[[metrics.words, "Words"], [metrics.sections, "Sections"], [metrics.quantifiedBullets, "Quantified results"], [keywords.filter((item) => item.coverage).length, "Matched keywords"]].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="mt-1 text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">ATS score</p>
            <div className="mt-6 flex flex-wrap items-center gap-8">
              <ProgressCircle value={displayScore} label="ATS Match" />
              <div className="max-w-md">
                <h3 className="text-xl font-semibold text-white">Resume strength</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{summary}</p>
                <p className="mt-3 text-sm text-indigo-300">{formatScore(displayScore)} overall match</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Keyword coverage</p>
            <div className="mt-4 space-y-3">
              {keywords.map((item) => (
                <div key={item.keyword} className="rounded-xl bg-slate-900 px-4 py-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-300">{item.keyword}</span>
                    <span className="text-indigo-400">{item.coverage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <h3 className="text-xl font-semibold text-white">Suggested improvements</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            {suggestions.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <h3 className="text-xl font-semibold text-white">Cover letter starter</h3>
          <p className="mt-4 text-sm leading-7 text-slate-400">{coverLetter}</p>
          <button onClick={copyCoverLetter} className="mt-5 rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800">Copy cover letter</button>
        </div>
      </div>
    </motion.div>
  );
}
