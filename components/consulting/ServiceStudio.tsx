"use client";

import { useRef, useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import { diagram, relay } from "./studioArt";
import { exchange } from "./studioMotion";
import "./studio.css";

const services = [
  ["digital-strategy", "Process improvement", "Map one job from start to finish.", "We trace a recent order from enquiry to delivery and show you where to remove duplicate work.", "Explore process improvement"],
  ["crm-implementation", "CRM & systems", "Give both teams the same view.", "We connect the information sales collects to the tasks delivery needs, so a change of date reaches everyone.", "Explore CRM"],
  ["marketing-automation", "Marketing automation", "Follow up at the right moment.", "We set a follow-up rule for open quotes and stop the sequence as soon as the customer responds.", "Explore automation"],
  ["websites", "Websites & enquiries", "Start with a better enquiry.", "We change the questions on your website to match the job, so your team can prepare a useful reply.", "Explore websites"],
  ["ongoing-consultancy", "Ongoing consultancy", "Choose who puts the plan into action.", "With Consulting (€2,500 a month), we make the changes for you. With Advisory (€1,500 a month), we guide your team as they do the work.", "Compare partnerships"],
] as const;

export default function ServiceStudio({heading: Heading="h2"}:{heading?:"h2"|"h3"}) {
 const [order,setOrder]=useState([1,0,2,3,4]);
 const grid=useRef<HTMLDivElement>(null);
 const active=useRef<Animation[]>([]);
 const [current,...cards]=order;
 const [slug,name,title,description,cta]=services[current];
 useEffect(()=>{
   const root=grid.current!;
   const motion=matchMedia("(prefers-reduced-motion: reduce)");
   const finish=()=>active.current.forEach(animation=>animation.finish());
   motion.addEventListener("change",finish);
   const observer=new IntersectionObserver(([entry])=>{
     root.classList.toggle("studio-visible",entry.isIntersecting);
     if(entry.isIntersecting)root.classList.add("studio-entered");
   });
   observer.observe(root);
   return ()=>{observer.disconnect();motion.removeEventListener("change",finish);finish()};
 },[]);

 function choose(index:number,card:HTMLElement){
   const root=grid.current!;
   if(active.current.length)return;
   const panel=root.querySelector<HTMLElement>(".studio-panel")!;
   const next=[...order];
   [next[0],next[index]]=[next[index],next[0]];
   active.current=exchange(root,panel,card,()=>flushSync(()=>setOrder(next)));
 }
 return <div ref={grid} className="service-studio">
   <div className="studio-panel" aria-live="polite" aria-atomic="true">
     <div key={slug}>
       <div className="studio-feature-art" dangerouslySetInnerHTML={{__html:relay(current)}}/>
       <div className="studio-label">{name}</div>
       <Heading>{title}</Heading>
       <p>{description}</p>
       <a href={"/services/"+slug}>{cta} <ArrowUpRight size={18}/></a>
     </div>
   </div>
   <div className="studio-options">
     {cards.map((i,pos)=><Heading key={pos} className="studio-choice">
       <a data-art={i} href={"/services/"+services[i][0]} onClick={event=>{
         if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.button!==0)return;
         event.preventDefault();
         choose(pos+1,event.currentTarget.parentElement!);
       }}>
         <span className="studio-art" dangerouslySetInnerHTML={{__html:diagram(i)}}/>
         <span>{services[i][1]}</span><ArrowUpRight size={21} aria-hidden="true"/>
       </a>
     </Heading>)}
   </div>
 </div>
}
