// Run from the website root to refresh the static 1200 x 630 sharing card.
import { readFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";

const font = await readFile("public/brand/Manrope-Bold.ttf");
const image = async (path,width,height) => h("img", {
  src: "data:image/png;base64," + (await sharp("public/" + path).resize(width,height,{fit:"cover"}).png().toBuffer()).toString("base64"),
  width, height, style: {borderRadius: 12}
});
const div = (style,...children) => h("div", {style:{display:"flex", ...style}},...children);
const mockup = async (path,label) => div({flexDirection:"column",gap:14},
  await image(path,530,350), div({fontSize:24,color:"#233e59"},label));
const card = div({width:"100%", height:"100%", flexDirection:"column", padding:"46px 54px",
  background:"#f5f8fc", color:"#14243D",fontFamily:"Manrope",justifyContent:"space-between"},
  div({alignItems:"center", justifyContent:"space-between"},
    await image("brand/ingenium-logo.png",300,73),
    div({fontSize:37,letterSpacing:-1},"CRM, automation & e-commerce")),
  div({justifyContent:"space-between"},
    await mockup("case-studies/carlow-hearing-crm.webp","Carlow Hearing  /  Audiology CRM"),
    await mockup("project-previews/nitro-sports-supplements-20261203-desktop.webp","Nitro Sports Supplements  /  Retail POS")));
const render = new ImageResponse(card,{width:1200,height:630,fonts:[{name:"Manrope",data:font,weight:700}]});
await sharp(Buffer.from(await render.arrayBuffer())).jpeg({quality:90,mozjpeg:true}).toFile("public/brand/ingenium-projects.jpg");
