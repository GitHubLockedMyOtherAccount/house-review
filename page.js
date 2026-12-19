{
const $=s=>document.querySelector(s), LV=['','Low cost','Medium cost','High cost'];
const cost=n=>`<div class="cost"><b aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</b>${LV[n]}</div>`;
const ph=(f,a,c)=>`<figure class="ph"><img loading="lazy" src="img/${f}.jpg" alt="${a}">${c?`<figcaption class="cap">${c}</figcaption>`:''}</figure>`;
document.querySelectorAll('[data-c]').forEach(e=>e.outerHTML=cost(+e.dataset.c));

$('#split').addEventListener('input',e=>$('#cmp').style.setProperty('--x',e.target.value+'%'));

$('#mod').innerHTML=[
 ['light-left','Ornate bronze and glass ceiling light','Light fixtures','Replace them throughout with one modern style. Right now they change from room to room. <a href="#lights">See ideas for the bedrooms</a>.',2],
 ['closet','Bedroom with mirrored sliding closet doors framed in gold-colored metal','Bedroom closet doors','The sliding glass doors in the two main floor bedrooms have gold-colored metal trim. Swap them for doors with black trim.',1],
 ['faucet','Brushed steel sink faucet against black wall panels','Bathroom hardware','Replace the mix of stainless and brushed steel with black: faucets, shower trim, towel racks and handles.',2],
 ['theater','Basement room with wood floors and one small window','Basement home theater','Turn the downstairs “bedroom” into a theater with a drop-down screen and projector.',2],
 ['','','Kitchen hardware','Change the gold cabinet handles to black, and the gold sink faucet to match.',1]
].map(([f,a,h,t,c])=>`<article>${f?ph(f,a):''}<h3>${h}</h3><p>${t}</p>${cost(c)}</article>`).join('');

$('#nowl').innerHTML=[
 ['light-left','Ornate bronze ceiling light with patterned glass','Main floor, left bedroom: ornate bronze with patterned glass'],
 ['light-right','Plain bronze ceiling light with a frosted bowl','Main floor, right bedroom: plain bronze with a frosted bowl'],
 ['master-bed','Master bedroom with a brass ceiling fan on a long pole','Master bedroom: brass fan with wood blades and glass shades']
].map(([f,a,c])=>ph(f,a,c)).join('');

$('#cab').innerHTML=[
 ['Walls','Repaint the whole interior in a warm color.',3],
 ['Trim, if it’s real wood','Strip the black paint and stain the wood to go with the floors.',2],
 ['Trim, if it isn’t wood','Replace it with wood trim that better matches the hardwood.',3],
 ['Trim, budget version','Leave it in place and repaint it a softer color while the walls are being done.',1],
 ['Light fixtures','Keep the cabin-style ones and replace only the ones that don’t match. The metal cage lights in the mudroom and dining room are a good style to follow.',1]
].map(([h,t,c])=>`<div><h3>${h}</h3><p>${t}</p>${cost(c)}</div>`).join('');

const wd=['White Duck','Sherwin-Williams SW 7010','#E5DFD2'];
const P=[
 ['now','As it is now','White walls, black trim','How the rooms look today, for comparison.',[['White walls','Existing paint','#F4F3F0'],['Black trim','Existing paint','#16181B']]],
 ['light','Light and warm','Soft cream walls, medium-brown stain','Works for the whole house. It stays bright, so it’s the safest choice for selling.',[wd,['Medium-brown stain','Trim, close to the floors','#93694B']]],
 ['classic','Classic cabin','Rich tan walls, stain matched to the floors','Best in living areas and bedrooms that get good light.',[['Basket Beige','Sherwin-Williams SW 6143','#C0A98B'],['Floor-matched stain','Trim','#7B5844']]],
 ['between','In between','Beige walls that lean slightly gray, darker stain','Good for tying the stone and the wood together.',[['Balanced Beige','Sherwin-Williams SW 7037','#C0B2A2'],['Darker brown stain','Trim','#5A4233']]],
 ['green','Woodsy accent','One dark green wall, White Duck on the rest','For a feature wall, such as the stair wall or the downstairs bar area.',[['Castle Peak Gray','Benjamin Moore 1561, accent wall','#696757'],wd,['Floor-matched stain','Trim','#7B5844']]],
 ['budget','Budget trim','Soft cream walls, trim repainted dark bronze','Skips the stripping and staining. You could also paint the trim White Duck to match the walls.',[wd,['Urbane Bronze','Sherwin-Williams SW 7048, trim','#54504A']]]
];
const dark=h=>{const n=parseInt(h.slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11<140};
$('#pick').innerHTML=P.map((p,i)=>`<button id="b-${p[0]}" aria-pressed="${!i}">${p[1]}</button>`).join('');
$('#paints').innerHTML=P.map(p=>`<section id="p-${p[0]}" aria-label="${p[1]}"><figure><img src="img/bed-${p[0]}.jpg" alt="Left bedroom: ${p[2]}"></figure><figure><img src="img/stair-${p[0]}.jpg" alt="Stair wall: ${p[2]}"></figure><div class="sw"><div class="d"><h3>${p[1]}</h3><p>${p[2]}. ${p[3]}</p></div>${p[4].map(c=>`<div class="chip" style="background:${c[2]};color:${dark(c[2])?'#fff':'#1b1715'}"><b>${c[0]}</b>${c[1]}</div>`).join('')}</div></section>`).join('');
const box=$('#paints'),S=[...box.children],B=[...$('#pick').children];let cur=0;
const go=i=>{i=Math.max(0,Math.min(S.length-1,i));box.scrollTo({left:S[i].offsetLeft-S[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const mark=()=>{cur=Math.round(box.scrollLeft/(S[1].offsetLeft-S[0].offsetLeft));B.forEach((b,i)=>b.setAttribute('aria-pressed',i===cur));$('#prev').disabled=cur===0;$('#next').disabled=cur===S.length-1};
box.addEventListener('scroll',mark,{passive:true});
box.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(cur+d)}});
B.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
$('#prev').addEventListener('click',()=>go(cur-1));$('#next').addEventListener('click',()=>go(cur+1));mark();

const F=[
 ['Kitchen',[],['disposal|Find out why the garbage disposal isn’t working. It may just be unplugged.'],'If you’re selling, getting the current disposal working is enough. If you decide to rent the house out instead, I’d put in a higher-powered one, because it gives tenants less chance of wrecking the plumbing. The backsplash and countertops look good, and I didn’t see any chips.'],
 ['Main floor',[['right','Right bedroom with bare windows','Bare windows in the right bedroom']],['coverings|Add window coverings here and in the rest of the house, in a style that fits the direction you pick.'],''],
 ['Master bedroom, closet and bathroom',[['plate','Medicine cabinet above a marble counter, with three uncovered switches below it','The uncovered switches are just below the cabinet'],['master-door','Master bathroom with a glass shower','Clean grout will make this shower shine']],['hole|Patch the hole in the closet wall where the wiring is.','cabinet|Fix the medicine cabinet door on the right side, which hangs at an angle. Try tightening the screws first.','plate|Put a cover plate on the main light switch. It needs a triple.','caulk|Re-caulk the sink and the bottom of the backsplash, probably in white.','grout|Have the cleaners spend extra time on the grout.'],''],
 ['Basement',[['theater','Basement bedroom with a white window inside black trim','The white escape window'],['base-shower','Basement tub with a yellowed shower surround','The bathroom’s dated shower surround']],['bulbs|Replace the three lights that are out in the downstairs bedroom.','garage|Replace the broken bolt lock on the inside of the door to the garage. I’d replace the handle at the same time so the two match.','escape|Paint the white escape window to match the others.','mirror|In the bathroom, check whether the corner mirror is supposed to open.','towel|Swap the bathroom towel rack for one that matches the other fixtures.'],'']
];
const O=[['Main floor bathroom hardware',[['faucet','Brushed steel faucet against black wall panels','Silver faucet'],['handle','Square black door handle on a black door','Black door handle, same room']],['bathhw|Swap the silver faucet and shower trim for black.'],'I don’t think this one is necessary, but it’s strange that the hardware in this bathroom doesn’t match the rest of the house. The door handle is black, while the faucet and shower are silver. The shower itself is older, but it works and I’d leave it alone.']];
const grp=([h,p,l,n])=>`<div${p.length?'':' style="grid-template-columns:minmax(0,1fr)"'}><div><h3>${h}</h3><ul>${l.map(x=>{const[k,t]=x.split('|');return`<li><label><input type="checkbox" id="fix-${k}"><span>${t}</span></label></li>`}).join('')}</ul>${n?`<p class="note">${n}</p>`:''}</div>${p.length?`<div class="pics">${p.map(a=>ph(...a)).join('')}</div>`:''}</div>`;
$('#fx').innerHTML=F.map(grp).join('');$('#fxo').innerHTML=O.map(grp).join('');
let saved={};try{saved=JSON.parse(localStorage.getItem('house-fixes')||'{}')}catch{}
document.querySelectorAll('#fixes input').forEach(i=>{i.checked=!!saved[i.id];i.addEventListener('change',()=>{saved[i.id]=i.checked;try{localStorage.setItem('house-fixes',JSON.stringify(saved))}catch{}})});

$('#lk').innerHTML=[
 ['volos','Fan for the main floor bedrooms','Kichler Volos, 48 inch','A sleek all-black fan that sits close to the ceiling, with a dimmable LED light and a wall control.','$335','https://www.kichler.com/products/ceiling-fans/indoor-ceiling-fans/volos-ceiling-fan-300032sbk'],
 ['ikon','Fan for the main floor bedrooms','Visual Comfort Ikon, 52 inch','Rounder and a little retro. The blades flip between black and walnut, so it could tie into the wood floors. Pick the Midnight Black version.','$449','https://www.visualcomfort.com/ikon-52-semi-flush-led-ceiling-fan-3ikr52d'],
 ['colgin','Fan for the main floor bedrooms','Visual Comfort Colgin, 44 inch','The smallest fan here, suggested for rooms up to about 12 by 12 feet with standard ceilings. Comes with a remote.','$299','https://www.drewandjonathan.com/product/drew-jonathan-colgin-44-hugger-led-ceiling-fan/'],
 ['maeve','Fan for the master bedroom','Kichler Maeve, 52 inch','Hangs on a pole, so it suits the tall sloped ceiling. Ask about a longer pole and whether it works with the slope.','$450','https://www.kichler.com/kichler/products/ceiling-fans/indoor-ceiling-fans/maeve-led-52-ceiling-fan-satin-black'],
 ['disc','Light only','Kichler Ara, 11 inch','A thin, flat LED light with a black rim. The simplest and cheapest swap.','$46','https://www.kichler.com/sku/53011BK30'],
 ['drum','Light only','Kichler Shailene, 14 inch','A white fabric drum with black details. The softest look of the group.','$135','https://www.kichler.com/sku/43675BK'],
 ['globe','Light only','Kichler Albers, 8 inch','A white glass globe on a black collar. It’s small and takes one bulb, so it may be dim for a bigger room.','$175','https://www.kichler.com/products/indoor-lighting/flush-mount-lights/flush-mount-ceiling-lights/albers-ceiling-light-52586bk'],
 ['sputnik','Light only','Kichler Armstrong, 15 inch','Three crossed black rods with bare round bulbs. The boldest choice.','$190','https://www.kichler.com/products/indoor-lighting/flush-mount-lights/flush-mount-ceiling-lights/armstrong-ceiling-light-43196bk']
].map(([k,g,n,t,p,u])=>`<article><img class="${k}" loading="lazy" src="img/p-${k}.jpg" alt="${n} in black"><div class="tag">${g}</div><h3>${n}</h3><p>${t}</p><p><b>About ${p}</b> · <a href="${u}">View product</a></p></article>`).join('');

}
