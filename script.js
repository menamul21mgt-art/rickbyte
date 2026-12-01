const products = [
 {id:1,name:"Wireless Earbuds",category:"Audio & Entertainment",sub:"Wireless Earbuds",price:1450,emoji:"🎧"},
 {id:2,name:"Bluetooth Speaker",category:"Audio & Entertainment",sub:"Bluetooth Speakers",price:2200,emoji:"🔊"},
 {id:3,name:"Bluetooth Headphones",category:"Audio & Entertainment",sub:"Bluetooth Headphones",price:1850,emoji:"🎧"},
 {id:4,name:"Gaming Headset",category:"Audio & Entertainment",sub:"Gaming Headsets",price:2650,emoji:"🎮"},
 {id:5,name:"Fast Charging Cable",category:"Mobile & Communication",sub:"Chargers & Cables",price:350,emoji:"🔌"},
 {id:6,name:"Premium Phone Case",category:"Mobile & Communication",sub:"Mobile Covers & Cases",price:450,emoji:"📱"},
 {id:7,name:"Screen Protector",category:"Mobile & Communication",sub:"Screen Protectors",price:250,emoji:"🛡️"},
 {id:8,name:"Feature Phone",category:"Mobile & Communication",sub:"Feature Phones",price:1750,emoji:"☎️"},
 {id:9,name:"Wireless Mouse",category:"Computer & Laptop Accessories",sub:"Wireless Mouse",price:650,emoji:"🖱️"},
 {id:10,name:"Mechanical Keyboard",category:"Computer & Laptop Accessories",sub:"Keyboards",price:2850,emoji:"⌨️"},
 {id:11,name:"Laptop Stand",category:"Computer & Laptop Accessories",sub:"Laptop Stands",price:950,emoji:"💻"},
 {id:12,name:"USB Hub",category:"Computer & Laptop Accessories",sub:"USB Hubs",price:750,emoji:"🔗"},
 {id:13,name:"Webcam",category:"Computer & Laptop Accessories",sub:"Webcams",price:1600,emoji:"📷"},
 {id:14,name:"Laptop Cooling Pad",category:"Computer & Laptop Accessories",sub:"Cooling Pads",price:1250,emoji:"❄️"},
 {id:15,name:"Laptop Bag",category:"Computer & Laptop Accessories",sub:"Laptop Bags",price:1100,emoji:"🎒"},
 {id:16,name:"Wired Microphone",category:"Audio & Entertainment",sub:"Microphones",price:990,emoji:"🎙️"}
];
let cart = JSON.parse(localStorage.getItem("rickbyte-cart") || "[]");
let activeCategory = "All";
let searchTerm = "";
const money = n => "৳" + n.toLocaleString("en-BD");
const grid = document.getElementById("productGrid");

function renderProducts(){
 let list = products.filter(p => (activeCategory==="All" || p.category===activeCategory) && (p.name+" "+p.sub).toLowerCase().includes(searchTerm));
 const sort = document.getElementById("sortSelect").value;
 if(sort==="low") list.sort((a,b)=>a.price-b.price);
 if(sort==="high") list.sort((a,b)=>b.price-a.price);
 document.getElementById("resultCount").textContent = `${list.length} products`;
 grid.innerHTML = list.length ? list.map(p=>`<article class="product"><div class="product-art">${p.emoji}</div><div class="product-info"><span class="product-category">${p.sub}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add" data-add="${p.id}">Add to cart</button></div></div></article>`).join("") : "<p>No products found. Try another search.</p>";
}
function saveCart(){localStorage.setItem("rickbyte-cart",JSON.stringify(cart));renderCart()}
function renderCart(){
 const count=cart.reduce((n,i)=>n+i.qty,0), total=cart.reduce((n,i)=>n+i.price*i.qty,0);
 document.getElementById("cartCount").textContent=count;
 document.getElementById("cartTotal").textContent=money(total);
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(i=>`<div class="cart-row"><div><strong>${i.name}</strong><br>${money(i.price)} × ${i.qty}</div><div><strong>${money(i.price*i.qty)}</strong><br><button data-remove="${i.id}">Remove</button></div></div>`).join(""):"<p>Your cart is empty.</p>";
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show")}
grid.addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;const p=products.find(x=>x.id===id), found=cart.find(x=>x.id===id);found?found.qty++:cart.push({...p,qty:1});saveCart();});
document.getElementById("cartItems").addEventListener("click",e=>{const id=Number(e.target.dataset.remove);if(!id)return;cart=cart.filter(x=>x.id!==id);saveCart()});
document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".category.active").classList.remove("active");b.classList.add("active");activeCategory=b.dataset.category;renderProducts()}));
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();searchTerm=document.getElementById("searchInput").value.trim().toLowerCase();renderProducts()});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{if(!cart.length){alert("Your cart is empty.");return}closeCart();document.getElementById("checkoutDialog").showModal()});
document.getElementById("checkoutForm").addEventListener("submit",e=>{e.preventDefault();alert("This is a frontend demo. Connect a backend before accepting real orders or payments.");document.getElementById("checkoutDialog").close()});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
