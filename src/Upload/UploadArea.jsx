import { motion } from "framer-motion";
import { FaUpload } from "react-icons/fa";

export default function UploadArea({
  getRootProps,
  getInputProps,
  isDragActive,
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      {...getRootProps()}
      className={`cursor-pointer rounded-3xl border-2 border-dashed p-12 transition-all duration-300
      ${
        isDragActive
          ? "border-indigo-500 bg-indigo-500/10"
          : "border-slate-700 bg-slate-900 hover:border-indigo-400"
      }`}
    >
      <input {...getInputProps()} />

      <div className="flex flex-col items-center justify-center">
        <motion.div
          animate={{
            y: isDragActive ? -8 : 0,
            scale: isDragActive ? 1.15 : 1,
          }}
        >
          <FaUpload className="mb-6 text-6xl text-indigo-400" />
        </motion.div>

        <h2 className="text-3xl font-bold">
          Upload Resume
        </h2>

        <p className="mt-3 text-slate-400">
          Drag & Drop your PDF here
        </p>

        <p className="mt-1 text-sm text-slate-500">
          or click anywhere to browse
        </p>

        <div className="mt-8 rounded-xl bg-slate-800 px-6 py-3">
          <span className="text-sm text-slate-300">
            PDF only • Max 5 MB
          </span>
        </div>
      </div>
    </motion.div>
  );
}