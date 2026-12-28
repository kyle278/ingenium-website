"use client";
import ConsultationLink from "./ConsultationLink";
import { useState } from "react";
import type { Tool } from "@/lib/business-tools";
import { worksheet } from "@/lib/tool-worksheets";

export default function Worksheet({ tool }: { tool: Tool }) {
  const labels = tool.prompts!,
    samples = tool.samples!;
  const empty = () => labels.map(() => "");
  const [values, set] = useState(empty),
    [step, move] = useState(0),
    [guided, guide] = useState(true),
    [example, mark] = useState(false),
    [status, message] = useState("");
  const link = tool.slug === "utm-link-builder";
  let results: string[] = [],
    error = "";
  try {
    results = worksheet(tool.slug, values);
  } catch (err) {
    error = (err as Error).message;
  }
  function update(i: number, v: string) {
    set((prev) => prev.map((x, j) => (i === j ? v : x)));
    message("");
  }
  function reset(use: boolean) {
    mark(use);
    set(use ? samples : empty());
    move(0);
    message("");
  }
  function field(label: string, i: number) {
    const file = label.startsWith("Lighthouse");
    const parts = label.split(", ");
    const multi = parts.length > 1 && i === labels.length - 1;
    const rows = values[i].split("\n");
    return (
      <div key={i} className="bt-field">
        {multi ? (
          <fieldset>
            <legend>{label}</legend>
            {rows.map((row, j) => {
              const cells = row.split(",");
              return (
                <div className="bt-entry" key={j}>
                  {parts.map((part, k) => (
                    <label key={k}>
                      {part}
                      <input
                        value={cells[k] ?? ""}
                        placeholder={samples[i]
                          .split("\n")[0]
                          .split(",")
                          [k]?.trim()}
                        onChange={(event) => {
                          const next = parts.map((_, n) =>
                            n === k
                              ? event.target.value.replace(/[,\n]/g, " ")
                              : (cells[n] ?? ""),
                          );
                          update(
                            i,
                            rows
                              .map((r, l) => (l === j ? next.join(",") : r))
                              .join("\n"),
                          );
                        }}
                      />
                    </label>
                  ))}
                  {rows.length > 1 && (
                    <button
                      onClick={() =>
                        update(i, rows.filter((_, l) => l !== j).join("\n"))
                      }
                    >
                      Remove row {j + 1}
                    </button>
                  )}
                </div>
              );
            })}
            <button onClick={() => update(i, values[i] + "\n")}>
              + Add row
            </button>
            <details>
              <summary>Paste comma-separated rows</summary>
              <textarea
                aria-label={label}
                rows={5}
                placeholder={samples[i]}
                value={values[i]}
                onChange={(ev) => update(i, ev.target.value)}
              />
            </details>
          </fieldset>
        ) : (
          <label>
            {label}
            {file ? (
              <>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={async (ev) => {
                    const f = ev.target.files?.[0];
                    if (f)
                      update(
                        i,
                        f.size > 15000000 ? "File too large" : await f.text(),
                      );
                  }}
                />
                <small>
                  {values[i] === "File too large"
                    ? "Choose a file under 15 MB."
                    : values[i]
                      ? "Report loaded locally"
                      : "Select a JSON file up to 15 MB."}
                </small>
              </>
            ) : samples[i].includes("\n") ? (
              <textarea
                rows={4}
                value={values[i]}
                placeholder={samples[i]}
                onChange={(ev) => update(i, ev.target.value)}
              />
            ) : (
              <input
                value={values[i]}
                placeholder={samples[i]}
                onChange={(ev) => update(i, ev.target.value)}
              />
            )}
          </label>
        )}
      </div>
    );
  }
  return (
    <div className="bt-sheet">
      <div className="bt-between bt-toolbar">
        <div className="bt-switch" role="group" aria-label="Input mode">
          <button aria-pressed={guided} onClick={() => guide(true)}>
            Guided
          </button>
          <button aria-pressed={!guided} onClick={() => guide(false)}>
            Manual
          </button>
        </div>
        <button onClick={() => reset(example ? false : !values.some(Boolean))}>
          {example
            ? "Clear example"
            : values.some(Boolean)
              ? "Reset"
              : "Use example"}
        </button>
      </div>
      {example && (
        <p className="bt-notice">
          Example scenario • Replace the sample values with your own.
        </p>
      )}
      <div className="bt-grid bt-dashboard">
        <section className="bt-panel bt-copy">
          {guided && (
            <div className="bt-progress">
              Step {step + 1} of {labels.length}
              <progress
                aria-label="Progress"
                value={step + 1}
                max={labels.length}
              />
            </div>
          )}
          <h2>{guided ? "Build your answer" : "Your inputs"}</h2>
          <p>{tool.description}</p>
          {link && (
            <p>
              Use public labels only. Exclude personal data and credentials.
            </p>
          )}
          {labels.map((l, i) => (!guided || step === i ? field(l, i) : null))}
          {guided && (
            <div className="bt-steps">
              {step > 0 && <button onClick={() => move(step - 1)}>Back</button>}
              <button
                className="bt-primary"
                disabled={
                  !values[step].trim() && !labels[step].includes("optional")
                }
                onClick={() => {
                  if (step + 1 < labels.length) return move(step + 1);
                  guide(false);
                  requestAnimationFrame(() => document.querySelector<HTMLElement>(".bt-sheet-results")?.focus());
                }}
              >
                {step + 1 === labels.length ? "View results" : "Continue"}
              </button>
            </div>
          )}
        </section>
        <section tabIndex={-1} aria-label="Results" className="bt-panel bt-sheet-results">
          <div className={"bt-art bt-result art-" + tool.art}>
            <strong>{guided ? "How it works" : "Your results"}</strong>
          </div>
          <div className="bt-copy" aria-live="polite">
            {guided ? (
              <p>{tool.method}</p>
            ) : error ? (
              <p role="alert">{error}</p>
            ) : (
              <>
                {results.map((line, i) => (
                  <div className="bt-output" key={i}>
                    {line}
                  </div>
                ))}
                <button
                  className="bt-primary"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        link ? results[0] : results.join("\n"),
                      );
                      message("Copied");
                    } catch {
                      message("Select the text above to copy.");
                    }
                  }}
                >
                  {link ? "Copy URL" : "Copy results"}
                </button>
                {status}
                <button className="bt-primary" onClick={() => window.print()}>
                  Print or save PDF
                </button>
                <ConsultationLink tool={tool} />
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
