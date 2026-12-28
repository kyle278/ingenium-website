import Link from "next/link";
import { format, tools, type Tool } from "@/lib/business-tools";
import { guides } from "@/lib/tool-guides";

export default function ToolGuide({ tool }: { tool: Tool }) {
  const guide = guides[tool.slug];
  const headline = tool.prompts
    ? null
    : tool.calculate(tool.fields.map((f) => f.example)).headline;
  return (
    <>
      <section className="bt-more bt-guide-copy">
        <h2>{guide.question}</h2>
        <p>{guide.answer}</p>
        <h3>What you’ll need</h3>
        <p>{(tool.prompts ?? tool.fields.map((f) => f.label)).join(" · ")}</p>
        <aside className="bt-example">
          <h3>Worked example</h3>
          <p>{guide.example}</p>
          {headline && (
            <strong>
              {headline[0]} · {format(headline[1], headline[2])}
            </strong>
          )}
        </aside>
        <h3>
          {tool.prompts
            ? "How it works"
            : tool.fields[0].unit === "score"
              ? "How the assessment is scored"
              : "Calculation and assumptions"}
        </h3>
        <p>{tool.method}</p>
        <h3>{guide.followUp}</h3>
        <p>{guide.advice}</p>
        <p>
          Ingenium Consulting provides this tool free of charge. Your answers
          stay in your browser. You can print your results or save them as a PDF
          without signing up.
        </p>
        <Link href={tool.service}>
          {tool.service === "/book-a-call" ? "Book a free call" : tool.service === "/crm-automation" ? "Explore CRM and automation" : "Explore business growth services"}{" "}
          →
        </Link>
      </section>
      <div className="bt-more">
        <h2>Related tools</h2>
        <nav aria-label="Related tools">
          {guide.related.map((slug) => {
            const t = tools.find((item) => item.slug === slug)!;
            return (
              <Link key={slug} href={"/tools/" + slug}>
                {t.title} →
              </Link>
            );
          })}
          <Link href="/tools">All free business tools →</Link>
        </nav>
      </div>
    </>
  );
}
