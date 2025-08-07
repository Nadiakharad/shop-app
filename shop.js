let items = [];

window.onload = function () {
  const saved = localStorage.getItem("shoppingList");
  if (saved) {
    items = JSON.parse(saved);
    renderItems();
    updateTotal();
  }
};

function saveToStorage() {
  localStorage.setItem("shoppingList", JSON.stringify(items));
}

function addItem() {
  const nameInput = document.getElementById("itemName");
  const priceInput = document.getElementById("itemPrice");

  const name = nameInput.value.trim();
  const price = Number(priceInput.value);

  if (name === "" || isNaN(price) || price <= 0) {
    alert("لطفاً نام و قیمت معتبر وارد کنید.");
    return;
  }

  const newItem = {
    name: name,
    price: price
  };

  items.push(newItem);
  saveToStorage();

  nameInput.value = "";
  priceInput.value = "";

  renderItems();
  updateTotal();
}

function deleteItem(index) {
  items.splice(index, 1);
  saveToStorage();
  renderItems();
  updateTotal();
}

function renderItems() {
  const list = document.getElementById("shoppingList");
  list.innerHTML = "";

  items.map((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ${item.price.toLocaleString()} تومان
      <button onclick="deleteItem(${index})">❌</button>
    `;
    list.appendChild(li);
  });
}

function updateTotal() {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("totalPrice").textContent = total.toLocaleString();
}


