import { motion } from "framer-motion";
import {
  FaFilePdf,
  FaCheckCircle,
  FaTrash,
} from "react-icons/fa";

export default function FileCard({
  file,
  pages,
  onRemove,
}) {
  if (!file) return null;

  const size =
    file.size > 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(2)} KB`;

  const uploadedAt = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
        scale: 0.96,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: .35,
      }}
      className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
    >
      <div className="flex flex-wrap items-center gap-5">

        <div className="rounded-2xl bg-red-500/10 p-4">
          <FaFilePdf className="text-5xl text-red-500" />
        </div>

        <div className="flex-1 min-w-[220px]">

          <h2 className="truncate text-lg font-semibold">
            {file.name}
          </h2>

          <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-400">

            <span>{size}</span>

            <span>{pages} Pages</span>

            <span>{uploadedAt}</span>

          </div>
        </div>

        <div className="flex items-center gap-4">

          <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2">

            <FaCheckCircle className="text-green-500" />

            <span className="text-sm text-green-400">
              Ready
            </span>

          </div>

          <button
            onClick={onRemove}
            className="rounded-xl bg-red-500/10 p-3 transition hover:bg-red-500 hover:text-white"
          >
            <FaTrash />
          </button>

        </div>

      </div>
    </motion.div>
  );
}