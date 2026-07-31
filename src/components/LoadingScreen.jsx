import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/70 p-10"
    >
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
      <p className="mt-5 text-lg font-semibold text-slate-200">Analyzing your resume...</p>
      <p className="mt-2 text-sm text-slate-400">Preparing ATS insights and rewrites.</p>
    </motion.div>
  );
}
