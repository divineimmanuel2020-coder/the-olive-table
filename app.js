const dishes=[
{id:1,name:"Burrata & stone fruit",category:"small",desc:"Creamy burrata, ripe peaches, basil oil, grilled sourdough",price:18500,img:"https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=700&q=85"},
{id:2,name:"Crispy calamari",category:"small",desc:"Lemon, garden herbs, smoked pepper aioli",price:16500,img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=85"},
{id:3,name:"Wild mushroom risotto",category:"mains",desc:"Slow-stirred arborio, parmesan, thyme, truffle oil",price:28500,img:"https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=700&q=85"},
{id:4,name:"Herb roast chicken",category:"mains",desc:"Lemon pan jus, crushed potatoes, market greens",price:32000,img:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=85"},
{id:5,name:"Slow-braised short rib",category:"mains",desc:"Red wine glaze, silky mash, charred carrots",price:39500,img:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85"},
{id:6,name:"Olive oil cake",category:"dessert",desc:"Citrus cream, seasonal berries, a little sea salt",price:12500,img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85"},
{id:7,name:"Dark chocolate crémeux",category:"dessert",desc:"Cocoa nib, whipped mascarpone, toasted hazelnut",price:14500,img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=85"},
{id:8,name:"House-made lemonade",category:"drinks",desc:"Fresh lemon, mint, just enough sweetness",price:6500,img:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=700&q=85"},
{id:9,name:"Hibiscus cooler",category:"drinks",desc:"Hibiscus, orange, ginger, sparkling water",price:7000,img:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=85"}
];
let basket=JSON.parse(localStorage.getItem("olive-order")||"[]"),category="all";const grid=document.querySelector("#menu-grid"),drawer=document.querySelector(".order-drawer"),scrim=document.querySelector(".scrim"),toast=document.querySelector(".toast"),money=n=>"₦"+n.toLocaleString("en-NG");
function notify(s){toast.textContent=s;toast.classList.add("show");clearTimeout(notify.t);notify.t=setTimeout(()=>toast.classList.remove("show"),2300)}
function renderMenu(){const list=dishes.filter(d=>category==="all"||d.category===category);grid.innerHTML=list.map(d=>`<article class="dish"><img src="${d.img}" alt="${d.name}" loading="lazy"><div><h3>${d.name}</h3><p>${d.desc}</p></div><span class="dish-price">${money(d.price)}</span><button class="dish-add" data-add="${d.id}">＋ Add to order</button></article>`).join("")}
function persist(){localStorage.setItem("olive-order",JSON.stringify(basket));renderBasket()}
function renderBasket(){document.querySelector(".order-count").textContent=basket.reduce((s,x)=>s+x.qty,0);document.querySelector(".order-items").innerHTML=basket.length?basket.map(x=>{const d=dishes.find(y=>y.id===x.id);return `<div class="order-line"><div><strong>${d.name}</strong><p>${x.qty} × ${money(d.price)}</p></div><div><strong>${money(d.price*x.qty)}</strong><p><button data-remove="${d.id}">Remove</button></p></div></div>`}).join(""):'<div class="empty-order">Your order is waiting to be started.</div>';document.querySelector("#order-total").textContent=money(basket.reduce((s,x)=>s+dishes.find(d=>d.id===x.id).price*x.qty,0))}
function openBasket(){drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");scrim.hidden=false;document.body.classList.add("lock")}
function closeBasket(){drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");scrim.hidden=true;document.body.classList.remove("lock")}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=+b.dataset.add,item=basket.find(x=>x.id===id);item?item.qty++:basket.push({id,qty:1});persist();notify("Added to your order")});
document.querySelectorAll(".menu-tabs button").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".menu-tabs .active").classList.remove("active");b.classList.add("active");category=b.dataset.category;renderMenu()}));
document.querySelector(".cart-fab").addEventListener("click",openBasket);document.querySelector(".cart-fab").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ")openBasket()});document.querySelector(".drawer-close").addEventListener("click",closeBasket);scrim.addEventListener("click",closeBasket);
document.querySelector(".order-items").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){basket=basket.filter(x=>x.id!==+b.dataset.remove);persist()}});
document.querySelector("#place-order").addEventListener("click",()=>notify("Demo order review — no order has been sent."));
document.querySelector("#booking-form").addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));e.currentTarget.querySelector(".form-message").textContent="Thank you, "+data.name+". Your sample request is ready for a real booking integration — this demo has not reserved a table.";e.currentTarget.reset()});
document.querySelector(".menu-toggle").addEventListener("click",e=>{const nav=document.querySelector(".nav"),open=nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",String(open))});document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav").classList.remove("open")));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeBasket()});renderMenu();renderBasket();

dishes.push(
{id:10,name:"Charred aubergine",category:"small",desc:"Whipped tahini, pomegranate, warm flatbread",price:14500,img:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85"},
{id:11,name:"Baked feta & honey",category:"small",desc:"Thyme, toasted pistachio, grilled country bread",price:17500,img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85"},
{id:12,name:"Seared sea bass",category:"mains",desc:"Lemon butter, crushed new potatoes, fennel",price:36500,img:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=85"},
{id:13,name:"Roasted pumpkin bowl",category:"mains",desc:"Herbed grains, whipped ricotta, toasted seeds",price:24500,img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85"},
{id:14,name:"Pistachio panna cotta",category:"dessert",desc:"Orange blossom, poached pear, pistachio crumb",price:13500,img:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=85"},
{id:15,name:"Espresso affogato",category:"dessert",desc:"Vanilla gelato, double espresso, dark chocolate",price:9500,img:"https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=85"},
{id:16,name:"Blood orange spritz",category:"drinks",desc:"Blood orange, rosemary, sparkling citrus",price:8500,img:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=700&q=85"},
{id:17,name:"Ginger mint cooler",category:"drinks",desc:"Fresh ginger, mint, lime, sparkling water",price:7500,img:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=85"}
);


/* Expanded concept-store interaction layer */
(()=>{
const css=`
.demo-flow{position:fixed;inset:0;z-index:9999;background:rgba(18,20,18,.62);display:grid;place-items:center;padding:18px;backdrop-filter:blur(8px)}
.demo-flow[hidden]{display:none}.demo-flow-card{width:min(620px,100%);max-height:92vh;overflow:auto;background:#faf8f2;color:#222820;padding:clamp(22px,5vw,42px);box-shadow:0 25px 90px #0004;position:relative}
.demo-flow-close{position:absolute;right:18px;top:12px;border:0;background:none;font-size:28px;cursor:pointer;color:inherit}
.demo-flow-kicker{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:#78816f;margin:0 0 12px}
.demo-flow-card h2{font:500 clamp(32px,6vw,48px)/1.05 Georgia,serif;margin:0 32px 12px 0;letter-spacing:-.03em}
.demo-flow-copy{font-size:12px;line-height:1.8;color:#73796f;margin:0 0 24px}
.demo-flow-steps{display:flex;gap:8px;margin:20px 0 26px}.demo-flow-steps span{height:3px;background:#deded3;flex:1}.demo-flow-steps span.on{background:#68745f}
.demo-flow-form{display:grid;grid-template-columns:1fr 1fr;gap:12px}.demo-flow-form label{font-size:10px;color:#60675d;display:grid;gap:7px}.demo-flow-form label.wide{grid-column:1/-1}
.demo-flow-form input,.demo-flow-form select,.demo-flow-form textarea{width:100%;border:1px solid #d9d8ce;background:#fffdf8;padding:13px;font:12px Arial;color:#252a24;min-width:0}
.demo-flow-choice{display:flex;gap:9px;flex-wrap:wrap;margin:16px 0}.demo-flow-choice label{border:1px solid #d9d8ce;padding:12px;font-size:10px;display:flex;gap:8px;align-items:center;cursor:pointer;background:#fffdf8}
.demo-flow-actions{display:flex;justify-content:space-between;gap:12px;margin-top:24px}.demo-flow-actions button{border:1px solid #28342b;padding:14px 18px;background:#28342b;color:white;font-size:10px;letter-spacing:.08em;cursor:pointer}.demo-flow-actions button.secondary{background:transparent;color:#28342b}
.demo-flow-summary{border-top:1px solid #deded3;border-bottom:1px solid #deded3;padding:15px 0;margin:18px 0;font-size:11px;line-height:2}
.demo-flow-success{text-align:center;padding:18px 0}.demo-flow-success .mark{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:#e3e8dc;color:#53644c;font-size:24px;margin:0 auto 18px}
.demo-flow-track{margin:24px 0;text-align:left}.demo-flow-track div{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid #e5e2d8;font-size:11px}.demo-flow-track i{width:9px;height:9px;border-radius:50%;background:#87957c;margin-top:3px;flex:none}
.demo-flow-note{font-size:9px;color:#8b8e83;line-height:1.6;margin-top:16px}
@media(max-width:520px){.demo-flow-form{grid-template-columns:1fr}.demo-flow-form label.wide{grid-column:auto}.demo-flow-card{padding:25px 20px}.demo-flow-actions button{flex:1}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const layer=document.createElement("div");layer.className="demo-flow";layer.hidden=true;layer.innerHTML=`<section class="demo-flow-card" role="dialog" aria-modal="true" aria-label="Demo checkout"><button class="demo-flow-close" type="button" aria-label="Close">×</button><div class="demo-flow-content"></div></section>`;document.body.appendChild(layer);
const content=layer.querySelector(".demo-flow-content");let step=1,orderCode="";
const render=()=>{
const progress=`<div class="demo-flow-steps"><span class="${step>=1?"on":""}"></span><span class="${step>=2?"on":""}"></span><span class="${step>=3?"on":""}"></span></div>`;
if(step===1)content.innerHTML=`<p class="demo-flow-kicker">A considered checkout · 01 / 03</p><h2>Where should we send it?</h2><p class="demo-flow-copy">This is a fully interactive sample checkout. Enter any details to explore the experience; nothing will be submitted to a real store.</p>${progress}<form class="demo-flow-form" id="demoFlowAddress"><label>First name<input name="first" required placeholder="Your first name"></label><label>Last name<input name="last" required placeholder="Your last name"></label><label class="wide">Email address<input name="email" type="email" required placeholder="you@example.com"></label><label class="wide">Delivery address<input name="address" required placeholder="Street, area and city"></label><label>State / region<input name="region" required placeholder="State"></label><label>Phone number<input name="phone" required placeholder="+234"></label><div class="demo-flow-actions wide"><button type="button" class="secondary" data-flow-close>KEEP BROWSING</button><button type="submit">CONTINUE TO PAYMENT ↗</button></div></form>`;
if(step===2)content.innerHTML=`<p class="demo-flow-kicker">Payment preference · 02 / 03</p><h2>Choose how you'd pay.</h2><p class="demo-flow-copy">Select a sample payment method. No card or bank details are requested and no transaction will take place.</p>${progress}<div class="demo-flow-choice"><label><input type="radio" name="pay" value="Card" checked> Card payment</label><label><input type="radio" name="pay" value="Bank transfer"> Bank transfer</label><label><input type="radio" name="pay" value="Pay on delivery"> Pay on delivery</label></div><div class="demo-flow-summary">Delivery <b style="float:right">Calculated at checkout</b><br>Payment <b style="float:right">Demo only</b></div><div class="demo-flow-actions"><button class="secondary" data-flow-back>← BACK</button><button data-flow-review>REVIEW ORDER ↗</button></div>`;
if(step===3)content.innerHTML=`<p class="demo-flow-kicker">Almost there · 03 / 03</p><h2>Ready for your order?</h2><p class="demo-flow-copy">Review complete. Confirming will create a local sample order reference and open a simulated tracking timeline.</p>${progress}<div class="demo-flow-summary">Sample order <b style="float:right">DEMO-ORDER</b><br>Payment <b style="float:right">Not charged</b><br>Delivery <b style="float:right">Sample journey</b></div><div class="demo-flow-actions"><button class="secondary" data-flow-back>← BACK</button><button data-flow-confirm>PLACE DEMO ORDER ↗</button></div>`;
};
const open=()=>{step=1;layer.hidden=false;document.body.style.overflow="hidden";render()};
const close=()=>{layer.hidden=true;document.body.style.overflow=""};
layer.addEventListener("click",e=>{if(e.target===layer||e.target.closest(".demo-flow-close")||e.target.closest("[data-flow-close]"))close();if(e.target.closest("[data-flow-back]")){step=Math.max(1,step-1);render()}if(e.target.closest("[data-flow-review]")){step=3;render()}if(e.target.closest("[data-flow-confirm]")){orderCode="EL-"+Math.random().toString(36).slice(2,8).toUpperCase();content.innerHTML=`<div class="demo-flow-success"><div class="mark">✓</div><p class="demo-flow-kicker">Sample order created</p><h2>That was a lovely choice.</h2><p class="demo-flow-copy">Your demonstration order <b>${orderCode}</b> has been created locally. No payment was collected and no real delivery is scheduled.</p><div class="demo-flow-track"><div><i></i><span><b>Order received</b><br>Just now · Sample confirmation</span></div><div><i></i><span><b>Preparing your order</b><br>Next step in this simulated journey</span></div><div><i></i><span><b>On its way</b><br>Delivery status preview</span></div><div><i></i><span><b>Delivered</b><br>Final sample milestone</span></div></div><div class="demo-flow-actions"><button data-flow-close>BACK TO THE WEBSITE</button></div></div>`;}});
layer.addEventListener("submit",e=>{if(e.target.id==="demoFlowAddress"){e.preventDefault();step=2;render()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!layer.hidden)close()});
document.addEventListener("click",e=>{const b=e.target.closest("button,a");if(!b)return;const label=((b.id||"")+" "+(b.className||"")+" "+(b.textContent||"")).toLowerCase();if(/checkout|place-order|place order|continue to checkout/.test(label)){e.preventDefault();e.stopImmediatePropagation();open()}},true);
})();

// Refresh the expanded catalogue after its additional demo records are registered.
renderMenu();renderBasket();
