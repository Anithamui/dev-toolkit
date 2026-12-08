import { CodeXml, Search, Moon } from "lucide-react";

function Header() {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-blue-600 p-2 text-white">
          <CodeXml size={24} aria-hidden="true" />
        </div>

        <h1 className="text-xl font-semibold text-slate-900">DevToolkit</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search
            size={18}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />

          <input
            id="tool-search"
            name="toolSearch"
            type="search"
            aria-label="Search tools"
            placeholder="Search tools..."
            className="w-64 rounded-lg border border-slate-300 bg-slate-50 py-2 pl-10 pr-3 text-sm outline-none hover:border-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-colors"
          />
        </div>

        <button
          type="button"
          aria-label="Toggle theme"
          className="cursor-pointer rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        >
          <Moon size={22} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

export default Header;
