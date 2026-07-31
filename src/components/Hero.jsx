import { motion } from "framer-motion";
import UploadBox from "../Upload/UploadBox.jsx";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="absolute right-10 top-40 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="text-center text-6xl font-extrabold leading-tight"
        >
          AI Resume
          <span className="block bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Analyzer
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .3 }}
          className="mx-auto mt-6 max-w-3xl text-center text-lg text-slate-400"
        >
          Upload your resume and instantly receive an ATS score,
          role-specific keyword analysis, practical suggestions,
          a resume summary, and a professional cover letter starter.
        </motion.p>

        <div id="resume-uploader" className="mt-16 scroll-mt-28">
          <UploadBox />
        </div>
      </div>
    </section>
  );
}