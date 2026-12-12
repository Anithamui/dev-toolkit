import { Check, CircleAlert, CircleCheck, Copy, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";

const baseButtonClass = `text-sm font-medium text-slate-700 rounded-lg
 enabled:hover:bg-slate-100 enabled:active:bg-slate-200 enabled:cursor-pointer transition-colors
  disabled:opacity-50 disabled:cursor-not-allowed
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
   focus-visible:ring-offset-2`;

const baseTextareaClass = `min-h-80 rounded-lg border border-slate-300 font-mono text-sm p-3
 resize-y focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100`;

interface Feedback {
  type: "success" | "error";
  message: string;
}

type ParsedResult =
  | { success: true; data: unknown }
  | { success: false; message: string };

const parseJson = (input: string): ParsedResult => {
  if (!input.trim()) return { success: false, message: "Please enter JSON" };
  try {
    const parsedValue = JSON.parse(input);
    return { success: true, data: parsedValue };
  } catch (err) {
    if (err instanceof Error) {
      return { success: false, message: `Invalid JSON: ${err.message}` };
    }
    return { success: false, message: "Invalid JSON" };
  }
};

function JsonFormatter() {
  const [inputValue, setInput] = useState<string>("");
  const [outputValue, setOutput] = useState<string>("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!isCopied) return;

    const timer = setTimeout(() => {
      setIsCopied(false);
    }, 2000);

    return () => {
      clearTimeout(timer);
    };
  }, [isCopied]);

  const formatJson = (indentation: number) => {
    const parsedResult = parseJson(inputValue);
    if (parsedResult.success) {
      setOutput(JSON.stringify(parsedResult.data, null, indentation));
      setFeedback({
        type: "success",
        message:
          indentation > 0
            ? "JSON formatted successfully"
            : "JSON minified successfully",
      });
    } else {
      setFeedback({ type: "error", message: parsedResult.message });
      setOutput("");
    }
    setIsCopied(false);
  };

  const validateJson = () => {
    const parsedResult = parseJson(inputValue);
    if (parsedResult.success)
      setFeedback({ type: "success", message: "Valid JSON" });
    else setFeedback({ type: "error", message: parsedResult.message });
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(event.target.value);
    setOutput("");
    setFeedback(null);
    setIsCopied(false);
  };
  const handleClear = () => {
    setInput("");
    setOutput("");
    setFeedback(null);
    setIsCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputValue);
      setIsCopied(true);
    } catch {
      setFeedback({ type: "error", message: "Failed to copy to clipboard" });
      setIsCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="json-formatter-title"
      className="flex flex-col gap-2"
    >
      <header>
        <h2
          id="json-formatter-title"
          className="text-xl font-semibold text-slate-900"
        >
          JSON Formatter & Validator
        </h2>
        <p className="text-sm text-slate-500">
          Format, validate and minify your JSON data.
        </p>
      </header>
      <div className="flex flex-row mt-2 gap-2 justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            className={`px-4 py-2 border border-slate-200 bg-white ${baseButtonClass}`}
            type="button"
            onClick={() => formatJson(2)}
          >
            Format JSON
          </button>
          <button
            className={`px-4 py-2 border border-slate-200 bg-white ${baseButtonClass}`}
            type="button"
            onClick={() => formatJson(0)}
          >
            Minify
          </button>
          <button
            className={`px-4 py-2 border border-slate-200 bg-white ${baseButtonClass}`}
            type="button"
            onClick={validateJson}
          >
            Validate
          </button>
        </div>
        <button
          className={`px-4 py-2 flex items-center gap-1 ${baseButtonClass}`}
          type="button"
          onClick={handleClear}
        >
          <Trash2 size={14} aria-hidden="true" />
          Clear
        </button>
      </div>
      <div role="status">
        {feedback && (
          <p
            className={`text-sm inline-flex items-center gap-1 border rounded-lg p-3
           ${
             feedback.type === "success"
               ? "text-green-800 bg-green-50 border-green-200"
               : "text-red-800 bg-red-50 border-red-200"
           }`}
          >
            {feedback.type === "success" ? (
              <CircleCheck size={14} aria-hidden="true" />
            ) : (
              <CircleAlert size={14} aria-hidden="true" />
            )}
            {feedback.message}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between min-h-8">
            <label
              htmlFor="json-input"
              className="text-sm font-medium text-slate-700"
            >
              Input JSON
            </label>
          </div>

          <textarea
            id="json-input"
            placeholder="Paste your JSON here..."
            className={`bg-white ${baseTextareaClass}`}
            value={inputValue}
            onChange={handleInputChange}
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between min-h-8">
            <label
              htmlFor="json-output"
              className="text-sm font-medium text-slate-700"
            >
              Output JSON
            </label>
            <button
              className={`px-2 py-1 inline-flex items-center gap-1 ${baseButtonClass}`}
              type="button"
              disabled={!outputValue}
              onClick={handleCopy}
            >
              {isCopied ? (
                <span className="text-green-800 inline-flex items-center gap-1">
                  <Check size={14} aria-hidden={true} />
                  Copied!
                </span>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
            <span role="status" className="sr-only">
              {isCopied ? "Copied to clipboard" : ""}
            </span>
          </div>
          <textarea
            id="json-output"
            placeholder="Your result will appear here..."
            className={`bg-slate-100 ${baseTextareaClass}`}
            value={outputValue}
            readOnly
          />
        </div>
      </div>
    </section>
  );
}

export default JsonFormatter;
