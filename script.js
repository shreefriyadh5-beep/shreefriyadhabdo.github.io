// عدّل بيانات التواصل وروابط الحسابات من هذا الملف عند الحاجة.
const WHATSAPP_NUMBER = "967772699962";
const SOCIAL_LINKS = {
  instagram: "",
  facebook: "",
  tiktok: ""
};

const products = [
  {id:1,name:"قهوة يمنية أصيلة",tag:"اختيار موكاجي",description:"قهوة بطابع يمني غني، لعشاق النكهة الأصيلة ورائحة البن الدافئة.",image:"assets/images/roasted-coffee-beans.jpg"},
  {id:2,name:"حبوب بن مختارة",tag:"حبوب كاملة",description:"حبوب قهوة مناسبة لمن يفضل طحن البن وتحضير فنجانه بطريقته الخاصة.",image:"assets/images/coffee-cup-lantern.jpg"},
  {id:3,name:"قهوة مطحونة",tag:"سهلة التحضير",description:"خيار عملي لتحضير قهوتك اليومية والاستمتاع بلحظتك المفضلة.",image:"assets/images/coffee-cup-steam.jpg"},
  {id:4,name:"أدوات تحضير القهوة",tag:"لعشاق القهوة",description:"أدوات تساعدك على إعداد تجربة قهوة جميلة في المنزل أو العمل.",image:"assets/images/coffee-brewing-tools.jpg"}
];

const productGrid = document.getElementById("productGrid");
const cartItemsEl = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("cartOverlay");
const toast = document.getElementById("toast");
let cart = [];

function renderProducts(){
  productGrid.innerHTML = products.map(p => `
    <article class="product-card">
      <div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom"><span class="product-price">السعر عند التواصل</span><button class="add-cart" data-add="${p.id}" aria-label="أضف ${p.name} إلى السلة">+</button></div>
      </div>
    </article>`).join("");
}

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(()=>toast.classList.remove("show"),2300);
}
function openCart(){
  drawer.classList.add("open"); overlay.classList.add("show");
  drawer.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
}
function closeCart(){
  drawer.classList.remove("open"); overlay.classList.remove("show");
  drawer.setAttribute("aria-hidden","true"); document.body.style.overflow="";
}
function addToCart(id){
  const item = cart.find(x=>x.id===id);
  if(item) item.qty++;
  else cart.push({id,qty:1});
  renderCart(); showToast("تمت إضافة المنتج إلى سلتك");
}
function changeQty(id,delta){
  const item=cart.find(x=>x.id===id); if(!item)return;
  item.qty+=delta; if(item.qty<=0) cart=cart.filter(x=>x.id!==id);
  renderCart();
}
function removeItem(id){cart=cart.filter(x=>x.id!==id);renderCart();}
function renderCart(){
  const total=cart.reduce((sum,x)=>sum+x.qty,0);
  cartCount.textContent=total;
  if(!cart.length){
    cartItemsEl.innerHTML='<div class="empty-cart">سلتك فارغة حالياً.<br>اكتشف منتجات موكاجي وأضف ما تحب.</div>';
    return;
  }
  cartItemsEl.innerHTML=cart.map(item=>{
    const p=products.find(x=>x.id===item.id);
    return `<div class="cart-row">
      <img src="${p.image}" alt="">
      <div><h4>${p.name}</h4><small>السعر والوزن يحددان عند التواصل</small>
        <div class="quantity-controls"><button data-minus="${p.id}" aria-label="تقليل الكمية">−</button><span>${item.qty}</span><button data-plus="${p.id}" aria-label="زيادة الكمية">+</button></div>
      </div>
      <button class="remove-item" data-remove="${p.id}">حذف</button>
    </div>`;
  }).join("");
}
function sendOrder(){
  if(!cart.length){showToast("أضف منتجاً واحداً على الأقل قبل إرسال الطلب");return;}
  const name=document.getElementById("customerName").value.trim();
  const notes=document.getElementById("orderNotes").value.trim();
  let message="مرحباً موكاجي، أرغب في طلب المنتجات التالية:%0A";
  const lines=cart.map((item,i)=>{
    const p=products.find(x=>x.id===item.id);
    return `${i+1}. ${p.name} — الكمية: ${item.qty}`;
  });
  message += encodeURIComponent(lines.join("\n"));
  if(name) message += encodeURIComponent("\nالاسم: "+name);
  if(notes) message += encodeURIComponent("\nملاحظات: "+notes);
  message += encodeURIComponent("\nيرجى تأكيد السعر والتوفر وتفاصيل الاستلام.");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,"_blank","noopener");
}

productGrid.addEventListener("click",e=>{
  const btn=e.target.closest("[data-add]"); if(btn)addToCart(Number(btn.dataset.add));
});
cartItemsEl.addEventListener("click",e=>{
  const plus=e.target.closest("[data-plus]"), minus=e.target.closest("[data-minus]"), remove=e.target.closest("[data-remove]");
  if(plus)changeQty(Number(plus.dataset.plus),1);
  if(minus)changeQty(Number(minus.dataset.minus),-1);
  if(remove)removeItem(Number(remove.dataset.remove));
});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("sendOrder").addEventListener("click",sendOrder);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});

const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const opened=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(opened));
});
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent=new Date().getFullYear();

// روابط الشبكات الاجتماعية لا تظهر إلا بعد إدخال روابط الحسابات الفعلية أعلاه.
const socialContainer=document.getElementById("socialLinks");
const socialNames={instagram:"Instagram",facebook:"Facebook",tiktok:"TikTok"};
const activeSocials=Object.entries(SOCIAL_LINKS).filter(([,url])=>url.trim());
if(activeSocials.length){
  socialContainer.innerHTML=activeSocials.map(([key,url])=>`<a href="${url}" target="_blank" rel="noopener">${socialNames[key]}</a>`).join(" · ");
}
renderProducts();
renderCart();
