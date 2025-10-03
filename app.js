const pages = { landing: document.getElementById("landing"), products: document.getElementById("products"), cart: document.getElementById("cart") };
function showPage(page) { Object.values(pages).forEach(p => p.classList.remove("active")); pages[page].classList.add("active"); }
document.getElementById("get-started").onclick = () => showPage("products");
document.getElementById("nav-home").onclick = () => showPage("landing");
document.getElementById("nav-products").onclick = () => showPage("products");
document.getElementById("nav-cart").onclick = () => showPage("cart");
document.getElementById("continue-shopping").onclick = () => showPage("products");
document.getElementById("checkout").onclick = () => { alert("Checkout Coming Soon!"); };
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.id;
    const name = button.previousElementSibling.previousElementSibling.textContent;
    const price = parseFloat(button.previousElementSibling.textContent.replace("$", ""));
    const thumbnail = button.parentElement.querySelector("img").src;
    store.dispatch({ type: "ADD_TO_CART", payload: { id, name, price, thumbnail } });
    button.disabled = true;
  });
});
function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  const state = store.getState(); cartItemsContainer.innerHTML = "";
  let totalItems = 0, totalCost = 0;
  for (let id in state.items) {
    const item = state.items[id];
    totalItems += item.quantity; totalCost += item.quantity * item.price;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `<img src="${item.thumbnail}" width="50"><span>${item.name} - $${item.price}</span><span>Qty: ${item.quantity}</span><button class="inc">+</button><button class="dec">-</button><button class="del">Delete</button>`;
    div.querySelector(".inc").onclick = () => store.dispatch({ type: "INCREASE_ITEM", payload: id });
    div.querySelector(".dec").onclick = () => store.dispatch({ type: "DECREASE_ITEM", payload: id });
    div.querySelector(".del").onclick = () => store.dispatch({ type: "DELETE_ITEM", payload: id });
    cartItemsContainer.appendChild(div);
  }
  document.getElementById("cart-total-items").textContent = `Total items: ${totalItems}`;
  document.getElementById("cart-total-cost").textContent = `Total cost: $${totalCost}`;
  document.getElementById("cart-count").textContent = totalItems;
}
store.subscribe(renderCart);