import { ArrowRightLeft, Trash2 } from "lucide-react";
import {
  baseButtonClass,
  baseTextareaClass,
  ghostButtonClass,
  primaryButtonClass,
} from "../../styles/sharedStyles";
import { useState } from "react";

function JsonCompare() {
  const [originalInput, setOriginalInput] = useState<string>("");
  const [modifiedInput, setModifiedInput] = useState<string>("");

  const handleClear = () => {
    setOriginalInput("");
    setModifiedInput("");
  };
  return (
    <section
      aria-labelledby="json-compare-title"
      className="flex flex-col gap-2"
    >
      <header>
        <h2
          id="json-compare-title"
          className="text-xl font-semibold text-slate-900"
        >
          JSON Compare
        </h2>
        <p className="text-sm text-slate-500">
          Compare two JSON documents and identify added, removed and modified
          values.
        </p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between min-h-8">
            <label
              htmlFor="original-input"
              className="text-sm font-medium text-slate-700"
            >
              Original JSON
            </label>
          </div>

          <textarea
            id="original-input"
            placeholder="Enter original JSON..."
            className={`bg-white min-h-64 ${baseTextareaClass}`}
            value={originalInput}
            onChange={(e) => setOriginalInput(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between min-h-8">
            <label
              htmlFor="modified-input"
              className="text-sm font-medium text-slate-700"
            >
              Modified JSON
            </label>
          </div>
          <textarea
            id="modified-input"
            placeholder="Enter modified JSON..."
            className={`bg-white min-h-64 ${baseTextareaClass}`}
            value={modifiedInput}
            onChange={(e) => setModifiedInput(e.target.value)}
          />
        </div>
      </div>
      <div className="flex mt-2 gap-2">
        <button
          type="button"
          className={`inline-flex items-center gap-1 ${baseButtonClass} ${primaryButtonClass}`}
        >
          <ArrowRightLeft size={14} aria-hidden="true" />
          Compare JSON
        </button>
        <button
          className={`px-4 py-2 flex items-center gap-1 ${baseButtonClass} ${ghostButtonClass}`}
          type="button"
          onClick={handleClear}
        >
          <Trash2 size={14} aria-hidden="true" />
          Clear
        </button>
      </div>
    </section>
  );
}

export default JsonCompare;
