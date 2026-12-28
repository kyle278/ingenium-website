import Image from "next/image";
import { notFound } from "next/navigation";
import { LibraryHeader } from "@/components/consulting/ResourceLibrary";
import styles from "@/components/consulting/library.module.css";
import { examples } from "../../examples";

type Props = {params:Promise<{slug:string}>};
export function generateStaticParams() { return examples.map(({slug}) => ({slug})); }
async function lookup({params}:Props) {
  const {slug} = await params;
  return examples.find(item => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props:Props) {
  const item = await lookup(props);
  return {title:"Sample case study | "+item.title, description:"Fictional example. "+item.summary, robots:{index:false,follow:true}};
}
export default async function Example(props:Props) {
  const item = await lookup(props);
  return <article className="consult-page">
    <LibraryHeader active="/case-studies" title={item.title}>
      <strong>Sample case study · {item.sector}</strong><br/>This fictional scenario illustrates a proposed workflow. It describes no actual client or measured results.
    </LibraryHeader>
    <div className={styles.story}>
      <Image src={"/case-studies/"+item.slug+".webp"} alt={item.alt} width={1200} height={675} sizes="(max-width: 800px) 95vw, 768px" />
      <h2>Where the work stalls</h2><p>{item.gap}</p>
      <h2>What to change</h2><p>{item.change}</p>
      <h2>How to test it</h2><p>{item.test}</p>
      <a className="consult-button" href={item.href} download={item.href.endsWith(".pdf")}>{item.action}</a>
    </div>
  </article>;
}

