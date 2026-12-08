import { House } from "lucide-react";

function Sidebar() {
  return (
    <nav className="w-64 bg-white border-r border-slate-200 p-6 shrink-0">
      <button
        className="w-full p-2 flex gap-2 items-center text-slate-900 rounded hover:bg-slate-100 
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        <House size={14} aria-hidden="true" />
        <span className="text-sm">Home</span>
      </button>
    </nav>
  );
}

export default Sidebar;
