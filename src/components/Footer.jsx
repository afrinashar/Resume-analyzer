import { FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-800">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8">
        <p className="text-sm text-slate-500">
          © 2026 AI Resume Analyzer
        </p>

        <FaGithub
          className="cursor-pointer text-2xl text-slate-400 transition hover:text-white"
        />
      </div>
    </footer>
  );
}