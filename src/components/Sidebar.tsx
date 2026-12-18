import { House, Braces, FileDiff } from "lucide-react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <nav className="w-64 bg-white border-r border-slate-200 p-6 shrink-0 flex flex-col gap-3">
      <NavLink
        to="/"
        className={({
          isActive,
        }) => `w-full p-2 flex gap-2 items-center rounded focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
        ${isActive ? "bg-blue-50 text-blue-600 font-medium" : "text-slate-900  hover:bg-slate-100"}`}
      >
        <House size={14} aria-hidden="true" />
        <span className="text-sm">Home</span>
      </NavLink>
      <span className="text-xs font-semibold text-slate-500 tracking-wider">
        TOOLS
      </span>
      <NavLink
        to="/json-formatter"
        className={({
          isActive,
        }) => `w-full p-2 flex gap-2 items-center rounded focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
        ${isActive ? "bg-blue-50 text-blue-600 font-medium" : "text-slate-900  hover:bg-slate-100"}`}
      >
        <Braces size={14} aria-hidden="true" />
        <span className="text-sm">JSON Formatter</span>
      </NavLink>
      <NavLink
        to="/json-compare"
        className={({
          isActive,
        }) => `w-full p-2 flex gap-2 items-center rounded focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
        ${isActive ? "bg-blue-50 text-blue-600 font-medium" : "text-slate-900  hover:bg-slate-100"}`}
      >
        <FileDiff size={14} aria-hidden="true" />
        <span className="text-sm">JSON Compare</span>
      </NavLink>
    </nav>
  );
}

export default Sidebar;
