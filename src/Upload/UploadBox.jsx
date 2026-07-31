import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { AnimatePresence, motion } from "framer-motion";
import { FaUpload } from "react-icons/fa";
import toast from "react-hot-toast";

import { extractPDFText } from "../services/pdfExtractor";
import { generateResumeInsights } from "../services/gemini";
import FileCard from "./FileCard.jsx";
import LoadingScreen from "../components/LoadingScreen.jsx";
import ErrorCard from "../components/ErrorCard.jsx";
import Dashboard from "../Dashboard/Dashboard.jsx";
import { ACCEPTED_FILE_TYPE, MAX_FILE_SIZE } from "../utils/constants.js";

export default function UploadBox() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [pages, setPages] = useState(0);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [targetRole, setTargetRole] = useState("Frontend Developer");

  const resetState = useCallback(() => {
    setFile(null);
    setResumeText("");
    setPages(0);
    setError("");
    setAnalysis(null);
  }, []);

  const onDrop = useCallback(async (acceptedFiles, fileRejections) => {
    setError("");

    if (!acceptedFiles.length) {
      const rejection = fileRejections?.[0]?.errors?.[0];
      toast.error(rejection?.code === "file-too-large" ? "Maximum file size is 5MB." : "Please upload a PDF file.");
      return;
    }

    const uploaded = acceptedFiles[0];

    if (uploaded.type !== ACCEPTED_FILE_TYPE) {
      toast.error("Only PDF files are allowed.");
      return;
    }

    if (uploaded.size > MAX_FILE_SIZE) {
      toast.error("Maximum file size is 5MB.");
      return;
    }

    try {
      setLoading(true);
      setFile(uploaded);

      const result = await extractPDFText(uploaded);
      const role = targetRole.trim() || "Frontend Developer";
      const insight = await generateResumeInsights(result.text, role);

      setResumeText(result.text);
      setPages(result.pages);
      setAnalysis(insight);

      toast.success("Resume uploaded successfully.");
    } catch (err) {
      setFile(null);
      setResumeText("");
      setPages(0);
      setAnalysis(null);
      setError(err.message || "Unable to read PDF.");
      toast.error(err.message || "Unable to read PDF.");
    } finally {
      setLoading(false);
    }
  }, [targetRole]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
  });

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <label htmlFor="target-role" className="text-sm font-semibold text-slate-200">
          What role are you targeting?
        </label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            id="target-role"
            value={targetRole}
            onChange={(event) => setTargetRole(event.target.value)}
            placeholder="e.g. Product Designer"
            className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500"
          />
          <span className="rounded-xl bg-indigo-500/10 px-4 py-3 text-center text-sm text-indigo-300">
            Used for keyword matching
          </span>
        </div>
      </div>
      <motion.div
        whileHover={{ scale: 1.01 }}
        {...getRootProps()}
        className={`cursor-pointer rounded-3xl border-2 border-dashed p-12 transition-all ${
          isDragActive
            ? "border-indigo-500 bg-indigo-500/10"
            : "border-slate-700 bg-slate-900"
        }`}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center">
          <FaUpload className="mb-5 text-6xl text-indigo-400" />
          <h2 className="text-2xl font-bold">Upload Resume</h2>
          <p className="mt-3 text-slate-400">Drag & drop your PDF here</p>
          <p className="mt-1 text-sm text-slate-500">Maximum size 5 MB</p>
        </div>
      </motion.div>

      <AnimatePresence mode="popLayout">
        {loading && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8">
            <LoadingScreen />
          </motion.div>
        )}

        {error && (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8">
            <ErrorCard message={error} />
          </motion.div>
        )}

        {!loading && file && (
          <motion.div key="file-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8">
            <FileCard file={file} pages={pages} onRemove={resetState} />
          </motion.div>
        )}

        {!loading && resumeText && analysis && (
            <Dashboard resumeText={resumeText} file={file} analysis={analysis} role={targetRole.trim() || "Frontend Developer"} onReset={resetState} />
        )}
      </AnimatePresence>
    </div>
  );
}