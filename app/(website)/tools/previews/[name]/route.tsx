import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { tools } from "@/lib/business-tools";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return ["directory", ...tools.map((t) => t.slug)].map((slug) => ({
    name: slug + ".png",
  }));
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const tool = tools.find((t) => t.slug + ".png" === name);
  if (!tool && name !== "directory.png")
    return new Response(null, { status: 404 });
  const [logo, font] = await Promise.all(
    ["ingenium-logo.png", "Manrope-Bold.ttf"].map((n) =>
      readFile(join(process.cwd(), "public/brand", n)),
    ),
  );
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: "#f2f7fc",
          color: "#071936",
          fontFamily: "Manrope",
          fontWeight: 700,
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            padding: "48px 66px",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={"data:image/png;base64," + logo.toString("base64")}
            width={282}
            height={69}
            alt="Ingenium"
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", fontSize: 29, color: "#087f78" }}>
              {tool?.category ?? "Ingenium Consulting"}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 67,
                lineHeight: 1.08,
                letterSpacing: "-2px",
              }}
            >
              {tool?.title ?? "Free business tools"}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 31,
                lineHeight: 1.27,
                color: "#40516a",
              }}
            >
              {tool?.description ??
                "Explore " +
                  tools.length +
                  " calculators and assessments for sales, marketing, websites, automation and operations."}
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            background: "#071936",
            color: "white",
            fontSize: 27,
            padding: "28px 66px",
          }}
        >
          <span>ingeniumconsulting.net/tools</span>
          <span style={{ color: "#60f2d4" }}>Free · No sign-up required</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Manrope", data: font, weight: 700, style: "normal" }],
    },
  );
}
