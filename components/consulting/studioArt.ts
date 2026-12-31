// Fixed illustration assets only. No CMS or visitor text enters the SVG.
const shapes=['<rect x="3" y="3" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/><path d="M6 9v9h8M10 6h8v9"/>','<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 4 16 4 16 0v-13M4 12c0 4 16 4 16 0"/>','<path d="M14 2 4 14h7l-1 8 10-12h-7z"/>','<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 6.5h.2M9 6.5h.2M6 13h8M6 16h5"/>','<circle cx="12" cy="12" r="9.5"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>']
const tag=['Job assigned','Team updated','Reply received','Enquiry sent','Plan agreed']
const glyph=(i:number,x:number,y:number,size:number,color='currentColor')=>`<g transform="translate(${x} ${y}) scale(${size/24})" stroke="${color}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none">${shapes[i]}</g>`
const wire=(d:string,cl='')=>`<g class="wire ${cl}"><path d="${d}" stroke="currentColor" opacity=".34" stroke-width="1.3"/><path class="beam" d="${d}" stroke="currentColor" stroke-width="2.6" stroke-dasharray="14 86" stroke-linecap="round" pathLength="100"/><circle class="spark" r="3.7" fill="white" style="offset-path:path('${d}')"/></g>`
export function relay(i:number){
const scenes=[
 '<path d="M92 80H135V108H190" stroke="currentColor" stroke-width="2.5"/><rect x="80" y="69" width="36" height="23" rx="5" fill="#c6defe"/><rect x="120" y="97" width="35" height="23" rx="5" fill="#598bd4"/><rect x="168" y="97" width="26" height="23" rx="5" fill="#12396f"/>',
 '<circle cx="100" cy="93" r="20" fill="#c4eee6"/><circle cx="100" cy="87" r="6" fill="#15897a"/><path d="M89 105q11-19 22 0" fill="#15897a"/><path d="M134 83h49m-49 14h37m-37 14h21" stroke="#548893" stroke-width="5" stroke-linecap="round"/>',
 '<rect x="93" y="71" width="83" height="48" rx="6" fill="#dbe9ff" stroke="#427ac7" stroke-width="2"/><path d="m96 75 38 29 39-29M96 115l27-21m23 0 27 21" stroke="#427ac7" stroke-width="2"/>',
 '<rect x="80" y="71" width="42" height="46" rx="5" fill="#9bddd8"/><path d="M134 77H184M134 88H170" stroke="#577987" stroke-width="5" stroke-linecap="round"/><rect x="131" y="100" width="48" height="14" rx="4" fill="#168885"/>',
 '<path d="M92 119V99M116 119V88M140 119V98M164 119V76" stroke="#b4cdfc" stroke-width="13"/><path d="M83 94 116 78 140 86 177 63" stroke="#1b5baf" stroke-width="3"/>']
return `<svg class="art" viewBox="0 0 320 188" fill="none" aria-hidden="true">
${wire('M-25 127 C40 127 4 57 70 57 H244 C295 57 257 120 344 120')}
${wire('M-25 76 C41 76 9 142 75 142 H233 C304 142 260 40 344 40','second')}
<g class="backpane"><rect x="93" y="27" width="152" height="102" rx="13" fill="currentColor" fill-opacity=".26" stroke="currentColor" stroke-opacity=".65"/></g>
<g class="sheet"><rect x="64" y="42" width="146" height="94" rx="12" fill="#fbfdff"/><path d="M78 55h1m8 0h1m8 0h1" stroke="#a3b9cf" stroke-width="5" stroke-linecap="round"/>${scenes[i]}</g>
<g class="token"><rect x="190" y="20" width="56" height="56" rx="15" fill="currentColor"/>${glyph(i,203,33,30,'#102e49')}</g>
<g class="receipt"><rect x="128" y="117" width="152" height="40" rx="10" stroke="currentColor" stroke-opacity=".7" fill="#112d4b"/>
<circle cx="149" cy="137" r="10" fill="currentColor"/><path class="check" d="m144 137 4 4 6-8" stroke="#103049" stroke-width="2.2" stroke-linecap="round"/><text x="166" y="142" font-family="sans-serif" font-weight="570" font-size="13" fill="white">${tag[i]}</text></g></svg>`}
export function diagram(i:number){
return `<svg class="art" viewBox="0 0 320 178" aria-hidden="true" fill="none">
${wire("M5 72H60C118 72 76 123 135 123H173C236 123 197 56 253 56H316")}
${wire("M5 105H44C112 105 85 45 150 45H174C222 45 221 123 270 123H316","second")}
<g class="mini"><rect x="19" y="59" width="82" height="54" rx="9" fill="#eaf4fd" stroke="#a2c6e4"/><path d="M35 76h45m-45 11h29m-29 11h37" stroke="#8da8c7" stroke-width="4" stroke-linecap="round"/></g>
<g class="chip"><rect x="116" y="39" width="87" height="92" rx="22" fill="currentColor" opacity=".28"/><rect x="116" y="34" width="87" height="89" rx="22" fill="#163959"/>${glyph(i,136,54,48,'#86e9ea')}</g>
<g class="done"><rect x="227" y="74" width="71" height="58" rx="13" fill="white"/><circle cx="262" cy="103" r="18" fill="#ddf5f0"/><path class="check" d="m253 103 7 7 12-15" stroke="#087e75" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`
}
