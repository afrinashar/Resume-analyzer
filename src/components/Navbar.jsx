import { FaFileAlt, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Navbar() {
  const scrollToUploader = () => {
    document.getElementById("resume-uploader")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-600 p-3">
            <FaFileAlt className="text-xl text-white" />
          </div>

          <div>
            <h1 className="text-xl font-bold">
              AI Resume Analyzer
            </h1>

            <p className="text-xs text-slate-400">
              Private browser-based analysis
            </p>
          </div>
        </div>

        <button
          onClick={scrollToUploader}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 transition hover:bg-indigo-500"
        >
          <FaStar />
          Analyze Resume
        </button>
      </div>
    </motion.nav>
  );
}