export function exchange(grid:HTMLElement,panel:HTMLElement,returnSlot:HTMLElement,swap:()=>void) {
 const root=grid.getBoundingClientRect(),start=returnSlot.getBoundingClientRect(),prior=panel.getBoundingClientRect();
 const mobile=matchMedia("(max-width:760px)").matches;
 const moving=!matchMedia("(prefers-reduced-motion: reduce)").matches && !!Element.prototype.animate;
 const front=returnSlot.cloneNode(true) as HTMLElement,back=panel.cloneNode(true) as HTMLElement;
 swap();
 const end=panel.getBoundingClientRect(),home=returnSlot.getBoundingClientRect();
 if(end.top<80 || (mobile && end.bottom>innerHeight))
   grid.scrollIntoView({behavior:moving?"smooth":"instant",block:"start"});
 if(returnSlot.matches(":focus-within"))panel.querySelector("a")?.focus({preventScroll:true});
 if(!moving)return [];
 const layer=document.createElement("div");
 layer.className="studio-flight";
 layer.inert=true;
 layer.setAttribute("aria-hidden","true");
 back.removeAttribute("aria-live");
 layer.append(back,front);
 grid.append(layer);
 function pin(node:HTMLElement,r:DOMRect){
   Object.assign(node.style,{position:"absolute",left:r.left-root.left+"px",top:r.top-root.top+"px",width:r.width+"px",height:r.height+"px"});
 }
 pin(front,start);pin(back,prior);
 grid.classList.add("studio-moving");
 returnSlot.classList.add("studio-return");
 const flights:Animation[]=[];
 const play=(node:Element,frames:Keyframe[],ms:number,delay=0,easing="linear")=>flights.push(node.animate(frames,{duration:ms,delay,easing,fill:"both"}));
 // Crossfade the two card sizes along one curve without stretching the lettering.
  function travel(from:DOMRect,to:DOMRect,copy:HTMLElement,destination:HTMLElement,sign:number,ms:number){
   const bend=mobile?Math.min(35,innerWidth*.09):Math.min(55,innerWidth*.044)
   const side=mobile && start.left<root.left+root.width/2 ? 1 : -1
   const frames=[],arrive=[]
   for(let j=0;j<=60;j++){
     const x=j/60,t=x*x*(3-2*x),arc=Math.sin(t*Math.PI)
     const cx=(from.left+from.width/2)*(1-t)+(to.left+to.width/2)*t+(mobile?side*sign*bend*arc:0)
     const cy=(from.top+from.height/2)*(1-t)+(to.top+to.height/2)*t-(mobile?0:sign*bend*arc)
     const w=from.width+(to.width-from.width)*(sign>0?t*t:1-(1-t)**3)
     const pose=(r:DOMRect,scale:number)=>'translate('+(cx-r.left-r.width/2)+'px,'+(cy-r.top-r.height/2)+'px) rotate('+sign*arc*3+'deg) scale('+scale+')'
     const fade=Math.min(1,Math.max(0,(x-(sign>0?.43:.19))/.26))
     frames.push({transform:pose(from,w/from.width),opacity:1-fade})
     arrive.push({transform:pose(to,w/to.width),opacity:fade})
   }
   play(copy,frames,ms)
   play(destination,arrive,ms)
 }

 travel(prior,home,back,returnSlot,-1,690);
 travel(start,end,front,panel,1,760);
 Array.from(panel.firstElementChild!.children).forEach((node,i)=>play(node,[{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],300,380+i*46,"cubic-bezier(.16,1,.3,1)"));
 play(panel,[{boxShadow:"0 0 0 0 #53dfc100"},{boxShadow:"0 0 0 4px #53dfc175,0 16px 36px -12px #13324f42",offset:.52},{boxShadow:"0 0 0 0 #53dfc100"}],520,455);
 Promise.allSettled(flights.map(a=>a.finished)).then(()=>{
   layer.remove();
   grid.classList.remove("studio-moving");
   returnSlot.classList.remove("studio-return");
   flights.forEach(a=>a.cancel());
   flights.length=0;
 });
 return flights;
}
