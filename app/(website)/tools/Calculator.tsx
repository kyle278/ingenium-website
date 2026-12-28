"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Printer } from "lucide-react";
import {
  errorFor,
  evaluate,
  format,
  grades,
  version,
  type Tool,
  type Field,
  type Outcome,
} from "@/lib/business-tools";

function Control({
  f,
  value,
  set,
  showError,
  id,
}: {
  f: Field;
  value: string;
  set: (v: string) => void;
  showError: boolean;
  id: string;
}) {
  const issue = errorFor(f, value);
  const error = value || showError ? issue : "";
  const max = Math.min(f.max, Math.max(f.range, issue ? 0 : Number(value)));
  const amount = issue ? 0 : Number(value);
  return (
    <div className="bt-control">
      {f.unit === "score" ? (
        <label>
          {f.label}
          <select
            id={id}
            value={value}
            onChange={(e) => set(e.target.value)}
            aria-invalid={!!error}
          >
            <option value="">Choose frequency</option>
            {grades.map((g, i) => (
              <option key={g} value={i}>
                {g}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <>
          <label>
            {f.label}
            {f.unit && " (" + f.unit + ")"}
            <input
              id={id}
              inputMode={f.whole ? "numeric" : "decimal"}
              value={value}
              onChange={(e) => set(e.target.value)}
              placeholder="—"
              autoComplete="off"
              aria-invalid={!!error}
              aria-describedby={error ? id + "-error" : undefined}
            />
          </label>
          <input
            type="range"
            aria-label={f.label + " slider"}
            aria-valuetext={issue ? "Not entered" : format(amount, f.unit)}
            min={0}
            step="any"
            max={max}
            value={amount}
            onChange={(e) =>
              set(
                String(
                  Number(
                    Number(e.target.value).toFixed(
                      f.whole ? 0 : f.unit === "%" ? 1 : 2,
                    ),
                  ),
                ),
              )
            }
            style={{
              background:
                "linear-gradient(to right, var(--color-brand) " +
                (100 * amount) / max +
                "%, #d7e2ee 0)",
            }}
          />
        </>
      )}
      {error && (
        <p role="alert" id={id + "-error"}>
          {error}
        </p>
      )}
    </div>
  );
}
function Summary({ tool, values }: { tool: Tool; values: string[] }) {
  return (
    <dl>
      {tool.fields.map((f, i) =>
        !values[i] || errorFor(f, values[i]) ? null : (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{format(Number(values[i]), f.unit)}</dd>
          </div>
        ),
      )}
    </dl>
  );
}
function Results({ tool, output }: { tool: Tool; output: Outcome }) {
  const { headline, sub, rows, actions, chart, ceiling } = output;
  const limit = ceiling ?? Math.max(...(chart ?? []).map(([, value]) => value));
  return (
    <>
      <div
        className={"bt-art bt-result art-" + tool.art}
        aria-live="polite"
        aria-atomic="true"
      >
        <small>{headline[0]}</small>
        <strong>{format(headline[1], headline[2])}</strong>
        <span>
          {sub[0]} · {format(sub[1], sub[2])}
        </span>
      </div>
      <div className="bt-copy">
        <h2>
          {tool.fields[0].unit === "score" ? "Dimension scores" : "Breakdown"}
        </h2>
        <dl>
          {rows.map(([name, value, unit], i) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{format(value, unit)}</dd>
              {chart?.[i] && limit > 0 && (
                <div className="bt-bar" aria-hidden="true">
                  <span style={{ width: (100 * chart[i][1]) / limit + "%" }} />
                </div>
              )}
            </div>
          ))}
        </dl>
        {(headline[1] === null ||
          sub[1] === null ||
          rows.some((row) => row[1] === null)) && (
          <p>
            N/A means the result cannot be calculated from these inputs. Check
            for zero values or unusually large targets.
          </p>
        )}
        {output.journey && (
          <>
            <h3 className="bt-journey-title">Your campaign journey</h3>
            <ol className="bt-journey">
              {output.journey.map(({ label, frequency }) => (
                <li key={label}>
                  <span>{label}</span>
                  <strong>{frequency}</strong>
                </li>
              ))}
            </ol>
          </>
        )}
        <details>
          <summary>How this is calculated</summary>
          <p>{tool.method}</p>
        </details>
        <h3>{actions.length > 1 ? "Your priority actions" : "Next step"}</h3>
        {actions.map((a) => (
          <p key={a}>{a}</p>
        ))}
        <button className="bt-primary" onClick={() => window.print()}>
          <Printer size={18} />
          Print or save as PDF
        </button>
        <Link className="bt-consult" href="/book-a-call">
          Discuss your results <ArrowRight size={17} />
        </Link>
      </div>
    </>
  );
}
export default function Calculator({ tool }: { tool: Tool }) {
  const fields = tool.fields;
  const empty = () => fields.map(() => "");
  const [values, setValues] = useState<string[]>(empty);
  const [guided, setGuided] = useState(true);
  const [step, go] = useState(0);
  const [submitted, submit] = useState(false);
  const [example, markExample] = useState(false);
  const [finished, finish] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const results = useRef<HTMLElement>(null);
  const output = evaluate(tool, values);
  const field = fields[step];
  const conflict = values.every((v, i) => !errorFor(fields[i], v))
    ? tool.check?.(values.map(Number))
    : "";
  const last = step === fields.length - 1;
  function focusHeading() {
    requestAnimationFrame(() => heading.current?.focus());
  }
  function change(i: number, v: string) {
    setValues(values.map((old, j) => (j === i ? v : old)));
    finish(false);
  }
  function move(i: number) {
    go(i);
    submit(false);
    focusHeading();
  }
  function toggle(next: boolean) {
    if (next === guided) return;
    if (next) {
      const incomplete = fields.findIndex((f, i) => errorFor(f, values[i]));
      go(incomplete < 0 ? 0 : Math.min(incomplete, step));
      finish(false);
    }
    submit(false);
    setGuided(next);
    focusHeading();
  }
  function next() {
    const invalid = fields.findIndex(
      (f, i) => i <= step && errorFor(f, values[i]),
    );
    if (invalid >= 0) {
      go(invalid);
      submit(true);
      requestAnimationFrame(() =>
        document.getElementById("bt-field-" + invalid)?.focus(),
      );
      return;
    }
    if (!last) {
      move(step + 1);
      return;
    }
    if (output) {
      finish(true);
      setGuided(false);
      requestAnimationFrame(() => {
        results.current?.focus({ preventScroll: true });
        results.current?.scrollIntoView({ block: "nearest" });
      });
    }
  }
  const control = (f: Field, i: number) => (
    <Control
      key={f.label}
      f={f}
      value={values[i]}
      set={(v) => change(i, v)}
      showError={submitted}
      id={"bt-field-" + i}
    />
  );
  return (
    <>
      <div className="bt-between bt-toolbar">
        <div role="group" aria-label="Input mode" className="bt-switch">
          <button aria-pressed={guided} onClick={() => toggle(true)}>
            Guided
          </button>
          <button aria-pressed={!guided} onClick={() => toggle(false)}>
            Manual
          </button>
        </div>
        {finished ? (
          <span>
            <Check size={18} /> Answers applied. Adjust any value to explore.
          </span>
        ) : (
          <span>Switch modes without losing your answers.</span>
        )}
      </div>
      {example && (
        <div className="bt-notice">
          Example scenario. Replace the sample answers with your own.{" "}
          <button
            onClick={() => {
              markExample(false);
              setValues(empty());
              move(0);
              finish(false);
            }}
          >
            Clear example
          </button>
        </div>
      )}
      {guided ? (
        <div className="bt-guide bt-panel">
          <div className="bt-question">
            <div className="bt-progress">
              Step {step + 1} of {fields.length}
              <progress
                aria-label="Question progress"
                max={fields.length}
                value={step + 1}
              />
            </div>
            <h2 tabIndex={-1} ref={heading}>
              {field.question}
            </h2>
            <p>{field.hint}</p>
            {control(field, step)}
            {field.unit === "%" && !errorFor(field, values[step]) && (
              <small>{Number(values[step])} out of every 100</small>
            )}
            {conflict && <p role="alert">{conflict}</p>}
            <div className="bt-between bt-steps">
              {step > 0 ? (
                <button onClick={() => move(step - 1)}>
                  <ArrowLeft size={17} /> Back
                </button>
              ) : (
                <button onClick={() => toggle(false)}>All inputs</button>
              )}
              <button className="bt-primary" onClick={next}>
                {last ? "See my results" : "Continue"} <ArrowRight size={18} />
              </button>
            </div>
          </div>
          <aside className="bt-summary">
            <div className={"bt-art art-" + tool.art} />
            <div className="bt-copy">
              {values.some(Boolean) ? (
                <>
                  <h3>Your answers so far</h3>
                  <Summary tool={tool} values={values} />
                </>
              ) : (
                <>
                  <h3>What you’ll get</h3>
                  <p>{tool.description}</p>
                  <p>
                    For{" "}
                    {tool.audience[0].toLowerCase() + tool.audience.slice(1)} ·{" "}
                    {tool.minutes} min
                  </p>
                  <button
                    onClick={() => {
                      setValues(fields.map((f) => String(f.example)));
                      markExample(true);
                      toggle(false);
                    }}
                  >
                    Try an example <ArrowRight size={17} />
                  </button>
                </>
              )}
            </div>
          </aside>
        </div>
      ) : (
        <div className="bt-grid bt-dashboard">
          <section className="bt-panel bt-copy">
            <div className="bt-between">
              <h2 ref={heading} tabIndex={-1}>
                Your inputs
              </h2>
              <button
                onClick={() => {
                  setValues(empty());
                  markExample(false);
                  finish(false);
                  go(0);
                }}
              >
                Reset
              </button>
            </div>
            {fields.map((f, i) => (
              <div key={f.label}>
                {f.unit === "score" && <p>{f.question}</p>}
                {control(f, i)}
              </div>
            ))}
            {output && (
              <button
                className="bt-jump"
                onClick={() => results.current?.focus()}
              >
                View results ↓
              </button>
            )}
            {conflict && <p role="alert">{conflict}</p>}
          </section>
          <section
            className="bt-panel"
            ref={results}
            tabIndex={-1}
            aria-label="Your results"
          >
            {output ? (
              <Results tool={tool} output={output} />
            ) : (
              <>
                <div className={"bt-art art-" + tool.art} />
                <div className="bt-copy">
                  <h2>Your results</h2>
                  <p aria-live="polite">
                    {conflict
                      ? "Check your weekly totals."
                      : "Complete the required inputs to see your results."}
                  </p>
                  {!values.some(Boolean) && (
                    <button
                      className="bt-primary"
                      onClick={() => {
                        setValues(fields.map((f) => String(f.example)));
                        markExample(true);
                      }}
                    >
                      Try an example
                    </button>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      )}
      {output && !guided && (
        <article className="bt-print">
          <h1>Ingenium · {tool.title}</h1>
          <p>
            {example ? "Example scenario · " : ""}
            {new Date().toLocaleDateString("en-IE")} · Version {version}
          </p>
          <h2>
            {output.headline[0]} ·{" "}
            {format(output.headline[1], output.headline[2])}
          </h2>
          <p>
            {output.sub[0]} · {format(output.sub[1], output.sub[2])}
          </p>
          <h3>Inputs</h3>
          <Summary tool={tool} values={values} />
          <h3>Results</h3>
          <dl>
            {output.rows.map(([label, n, u]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{format(n, u)}</dd>
              </div>
            ))}
          </dl>
          <h3>Method and assumptions</h3>
          <p>
            {tool.method} This scenario depends on your answers and does not
            guarantee outcomes.
          </p>
          <h3>Recommended actions</h3>
          {output.actions.map((a) => (
            <p key={a}>{a}</p>
          ))}
          <p>Discuss your results · www.ingeniumconsulting.net/book-a-call</p>
        </article>
      )}
    </>
  );
}
