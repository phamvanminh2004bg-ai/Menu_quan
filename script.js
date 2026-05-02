let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ===== ADD ===== */
function add(name, price){
  let table = document.getElementById("table").value;

  let item = cart.find(i => i.name === name);

  if(item){
    item.qty++;
  } else {
    cart.push({name, price, qty: 1, table: table});
  }

  save();
  updateCartCount();
}
/* ===== MINUS ===== */
function minus(name) {
  let item = cart.find(i => i.name === name);
  
  if (item) {
    item.qty--;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.name !== name);
    }
  }
  
  save();
  render();
  updateCartCount();
}

/* ===== SAVE ===== */
function save() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* ===== RENDER CART ===== */
function render(){
  let list = document.getElementById("list");
  if(!list) return;

  let total = 0;
  let tableName = cart.length > 0 ? cart[0].table : "";

  list.innerHTML = "";

  if(tableName){
    list.innerHTML += `<h3>📍 Bàn: ${tableName}</h3>`;
  }

  cart.forEach(i=>{
    list.innerHTML += `
      <div>
        <b>${i.name}</b><br>
        ${i.qty} x ${i.price}đ = ${i.qty * i.price}đ
      </div>
      <hr>
    `;
    total += i.qty * i.price;
  });

  document.getElementById("total").innerText = total;
}
/* ===== BADGE ===== */
function updateCartCount() {
  let el = document.getElementById("cart-count");
  if (!el) return;
  
  let count = cart.reduce((s, i) => s + i.qty, 0);
  el.innerText = count;
}

/* ===== ORDER ===== */
function order() {
  let text = "🧾 ĐƠN HÀNG\n";
  
  cart.forEach(i => {
    text += i.name + " x" + i.qty + "\n";
  });
  
  fetch("https://api.telegram.org/botTOKEN/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: "CHAT_ID",
      text: text
    })
  });
  
  alert("Đã gửi đơn!");
  
  cart = [];
  save();
  render();
  updateCartCount();
}

/* ===== CLEAR ALL ===== */
function clearCart() {
  if (confirm("Xoá toàn bộ giỏ hàng?")) {
    cart = [];
    save();
    render();
    updateCartCount();
  }
}

/* ===== INIT ===== */
window.onload = function() {
  render();
  updateCartCount();
};
function save(){
  localStorage.setItem("cart", JSON.stringify(cart));
}
function init(){
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartCount();
}
window.onload = function(){
  init();
  render();
};