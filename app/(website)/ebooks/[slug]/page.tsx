import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { gatedGuides } from "@/lib/ebooks";
import { buildMetadata } from "@/lib/seo";
import DownloadForm from "./DownloadForm";
import styles from "./guide.module.css";

type Props = { params: Promise<{slug:string}> };
export const generateStaticParams = () => gatedGuides.map(({slug}) => ({slug}));

async function lookup({params}: Props) {
  const {slug} = await params;
  const guide = gatedGuides.find(g => g.slug === slug || g.slug + ".pdf" === slug);
  if (!guide) notFound();
  if (slug !== guide.slug) redirect("/ebooks/" + guide.slug);
  return guide;
}

export async function generateMetadata(props: Props) {
  const guide = await lookup(props);
  return buildMetadata({ title: guide.title + " | Free PDF | Ingenium Consulting", description: guide.summary,
    path: "/ebooks/" + guide.slug, keywords: [guide.title], socialImage: "/ebooks/" + guide.slug + ".webp" });
}

export default async function GuidePage(props: Props) {
  const guide = await lookup(props);
  return <article className={"consult-page " + styles.page}>
    <Link href="/ebooks" className="consult-link">← All ebooks &amp; checklists</Link>
    <div className={styles.layout}>
      <section className={styles.intro}>
        <p className="consult-label">Free fillable PDF · 3 pages</p>
        <h1>{guide.title}</h1>
        <p className="consult-lead">{guide.summary}</p>
        <ul>{guide.points?.map(point => <li key={point}>{point}</li>)}</ul>
      </section>
      <aside className={styles.panel}>
        <Image src={"/ebooks/"+guide.slug+".webp"} alt="" width={1200} height={800} sizes="(max-width: 760px) 90vw, 430px" priority />
        <DownloadForm slug={guide.slug} />
      </aside>
      <section className={styles.preview}>
        <h2>Inside the guide</h2>
        <Image src={"/ebooks/"+guide.slug+"-preview.png"} width={1118} height={600} unoptimized alt={guide.preview || ""} />
      </section>
    </div>
  </article>;
}
