export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300"
    >
      {isDark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
