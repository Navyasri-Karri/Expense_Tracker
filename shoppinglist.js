document.addEventListener("DOMContentLoaded", () => {
  // ===== NAVBAR & DARK MODE =====
  const hamburger = document.querySelector(".hamburger");
  const menu = document.getElementById("hamburgerMenu");
  const darkBtnMenu = document.getElementById("darkModeToggle");
  const body = document.body;

  if (hamburger && menu) {
    hamburger.addEventListener("click", (e) => {
      menu.classList.toggle("show");
      e.stopPropagation();
    });

    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
        menu.classList.remove("show");
      }
    });
  }

  if (darkBtnMenu) {
    darkBtnMenu.addEventListener("click", () => {
      body.classList.toggle("dark");
    });
  }

    // Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    const confirmLogout = confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      localStorage.removeItem('currentUserData');
      window.location.href = 'index.html';
    }
  });

   // Load user info
  const userData = JSON.parse(localStorage.getItem('currentUserData'));
  if (userData) {
    const money = document.getElementById('startingMoneyDisplay');
    const userNameMenu = document.getElementById('userNameMenu');
    if (money) money.innerText = userData.currency + userData.startingMoney;
    if (userNameMenu) userNameMenu.innerText = userData.name;
  }
  
  // ===== SHOPPING LIST FUNCTIONALITY =====
  const itemName = document.getElementById("itemName");
  const itemQuantity = document.getElementById("itemQty"); // fixed ID
  const itemPrice = document.getElementById("itemPrice");
  const addItemBtn = document.getElementById("addItemBtn");
  const shoppingList = document.getElementById("shoppingList");
  const totalCost = document.getElementById("totalAmount"); // fixed ID

  const email =
    localStorage.getItem("currentLoginEmail") ||
    localStorage.getItem("currentSignupEmail") ||
    "guest";

  const storageKey = `${email}_shoppingItems`;

  const getItems = () => JSON.parse(localStorage.getItem(storageKey)) || [];
  const saveItems = (items) =>
    localStorage.setItem(storageKey, JSON.stringify(items));

  function renderList() {
    const items = getItems();
    shoppingList.innerHTML = "";

    if (items.length === 0) {
      shoppingList.innerHTML = "<li>No items added yet</li>";
      totalCost.textContent = "0.00";
      return;
    }

    let total = 0;

    items.forEach((item, index) => {
      const li = document.createElement("li");
      li.classList.add("shopping-item");
      total += item.price * item.quantity;

      li.innerHTML = `
        <div class="item-info">
          <strong>${item.name}</strong>
          <span>Qty: ${item.quantity} × ₹${item.price}</span>
        </div>
        <div class="item-buttons">
          <button class="edit-btn" data-index="${index}">Edit</button>
          <button class="delete-btn" data-index="${index}">Delete</button>
        </div>
      `;

      shoppingList.appendChild(li);
    });

    totalCost.textContent = total.toFixed(2);
  }

  function addItem() {
    const name = itemName.value.trim();
    const quantity = parseInt(itemQuantity.value) || 1;
    const price = parseFloat(itemPrice.value) || 0;

    if (!name) return alert("Please enter an item name!");

    const newItem = { name, quantity, price };
    const items = getItems();
    items.push(newItem);
    saveItems(items);
    renderList();

    itemName.value = "";
    itemQuantity.value = "";
    itemPrice.value = "";
  }

  function deleteItem(index) {
    const items = getItems();
    items.splice(index, 1);
    saveItems(items);
    renderList();
  }

  function editItem(index) {
    const items = getItems();
    const item = items[index];
    const li = shoppingList.children[index];

    li.innerHTML = `
      <input type="text" class="edit-name" value="${item.name}">
      <input type="number" class="edit-qty" value="${item.quantity}">
      <input type="number" class="edit-price" value="${item.price}">
      <button class="save-btn">Save</button>
    `;

    li.querySelector(".save-btn").addEventListener("click", () => {
      const newName = li.querySelector(".edit-name").value.trim();
      const newQty = parseInt(li.querySelector(".edit-qty").value) || 1;
      const newPrice = parseFloat(li.querySelector(".edit-price").value) || 0;

      if (!newName) return alert("Item name cannot be empty!");

      items[index] = { name: newName, quantity: newQty, price: newPrice };
      saveItems(items);
      renderList();
    });
  }

  addItemBtn.addEventListener("click", addItem);

  shoppingList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const index = e.target.dataset.index;
      deleteItem(index);
    } else if (e.target.classList.contains("edit-btn")) {
      const index = e.target.dataset.index;
      editItem(index);
    }
  });

  // Display saved data when page loads
  renderList();
});
