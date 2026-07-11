
// === Main Page Features ===
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const menu = document.getElementById('hamburgerMenu');
  const body = document.body;
  const darkBtnNav = document.querySelector('.dark-toggle');
  const darkBtnMenu = document.getElementById('darkModeToggle');

  if (hamburger && menu) {
    hamburger.addEventListener('click', e => { menu.classList.toggle('show'); e.stopPropagation(); });
    document.addEventListener('click', e => { if (!menu.contains(e.target) && !hamburger.contains(e.target)) menu.classList.remove('show'); });
  }

  if (darkBtnNav) darkBtnNav.addEventListener('click', () => body.classList.toggle('dark'));
  if (darkBtnMenu) darkBtnMenu.addEventListener('click', () => body.classList.toggle('dark'));



  // Tabs
  const tabs = document.querySelectorAll('.tab');
  const sections = document.querySelectorAll('.section');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      sections.forEach(sec => sec.classList.remove('active'));
      document.getElementById(tab.dataset.target)?.classList.add('active');
    });
  });

  // Load user info
  const userData = JSON.parse(localStorage.getItem('currentUserData'));
  if (userData) {
    const money = document.getElementById('startingMoneyDisplay');
    const userNameMenu = document.getElementById('userNameMenu');
    if (money) money.innerText = userData.currency + userData.startingMoney;
    if (userNameMenu) userNameMenu.innerText = userData.name;
  }

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    const confirmLogout = confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      localStorage.removeItem('currentUserData');
      window.location.href = 'index.html';
    }
  });
initLineChart();
drawExpenseChart();
updateTotalBalance();
});
// === Transaction Page Variables ===
const addBtn = document.getElementById("addBtn");
const transactionPage = document.getElementById("transactionPage");
const closePage = document.getElementById("closePage");
const savePage = document.getElementById("savePage");
const typeTabs = transactionPage.querySelectorAll(".tab");
const amountValue = document.getElementById("amountValue");
const numpadBtns = document.querySelectorAll(".numpad button");
const selectedCategoryDiv = document.getElementById("selectedCategory");
const categoriesContainer = document.getElementById("categoriesContainer");

let currentType = "expense";
let enteredAmount = "";
let selectedCategory = "";
let selectedSubCategory = "";


// Categories data with icons
const categoriesData = {
  expense: [
    {
      name: "Foods & Drinks",
      icon: '<img src="./assests/Food&drinks.png" alt="Foods & Drinks" />',
      subcategories: [
        { name: "Groceries", icon: '<img src="./assests/groceries.png" alt="Groceries" />' },
        { name: "Restaurant, Fast Food", icon: '<img src="./assests/fast food.png" alt="Restaurant" />' },
        { name: "Bar, Cafe", icon: '<img src="./assests/cafe.png" alt="Bar" />' }
      ]
    },
    {
      name: "Shopping",
      icon: '<img src="./assests/shopping.png" alt="Shopping" />',
      subcategories: [
        { name: "Clothes & Shoes", icon: '<img src="./assests/clothes.png" alt="Clothes" />' },
        { name: "Drug Store, Chemist", icon: '<img src="./assests/medicine.png" alt="Drug Store" />' },
        { name: "Electronics", icon: '<img src="./assests/electronics.png" alt="Electronics" />' },
        { name: "Gifts", icon: '<img src="./assests/gifts.png" alt="Gifts" />' },
        { name: "Beauty Products", icon: '<img src="./assests/beauty products.png" alt="Beauty Products" />' },
        { name: "Jewels, Accessories", icon: '<img src="./assests/jewelry.png" alt="Jewels" />' },
        { name: "Pets", icon: '<img src="./assests/pets.png" alt="Pets" />' },
        { name: "Stationary, Tools", icon: '<img src="./assests/stationary.png" alt="Stationary" />' },
        { name: "Furniture, Decoratives", icon: '<img src="./assests/furniture.png" alt="Furniture" />' }
      ]
    },
    {
      name: "Housing",
      icon: '<img src="./assests/housing.png" alt="Housing" />',
      subcategories: [
        { name: "Rent", icon: '<img src="./assests/rent.png" alt="Rent" />' },
        { name: "Maintenance, Repair", icon: '<img src="./assests/repair.png" alt="Maintenance" />' },
        { name: "Energy, Utilities", icon: '<img src="./assests/energy.png" alt="Energy" />' }
      ]
    },
    {
      name: "Transportation",
      icon: '<img src="./assests/transportation.png" alt="Transportation" />',
      subcategories: [
        { name: "Public Transport", icon: '<img src="./assests/public transport.png" alt="Public Transport" />' },
        { name: "Taxi", icon: '<img src="./assests/taxi.png" alt="Taxi" />' },
        { name: "Business Trips", icon: '<img src="./assests/business.png" alt="Business Trips" />' },
        { name: "Trips", icon: '<img src="./assests/trips.png" alt="Trips" />' }
      ]
    },
    {
      name: "Vehicle",
      icon: '<img src="./assests/vehicle.png" alt="Vehicle" />',
      subcategories: [
        { name: "Fuel", icon: '<img src="./assests/fuel.png" alt="Fuel" />' },
        { name: "Parking", icon: '<img src="./assests/parking.png" alt="Parking" />' },
        { name: "Vehicle Maintenance", icon: '<img src="./assests/maintenance.png" alt="Vehicle Maintenance" />' },
        { name: "Vehicle Insurance", icon: '<img src="./assests/insurance.png" alt="Vehicle Insurance" />' }
      ]
    },
    {
      name: "Life & Entertainment",
      icon: '<img src="./assests/entertainment.png" alt="Life & Entertainment" />',
      subcategories: [
        { name: "Active Sports, Fitness", icon: '<img src="./assests/fitness.png" alt="Active Sports" />' },
        { name: "Books, Audio, Subscriptions", icon: '<img src="./assests/subscription.png" alt="Books" />' },
        { name: "Gifts, Charity", icon: '<img src="./assests/charity.png" alt="Gifts & Charity" />' },
        { name: "Education", icon: '<img src="./assests/education.png" alt="Education" />' },
        { name: "Hobbies", icon: '<img src="./assests/hobbies.png" alt="Hobbies" />' },
        { name: "Holidays, Trips, Hotels", icon: '<img src="./assests/holidays.png" alt="Holidays" />' },
        { name: "Life Events", icon: '<img src="./assests/events.png" alt="Life Events" />' },
        { name: "TV, Films", icon: '<img src="./assests/film.png" alt="TV & Films" />' }
      ]
    },
    {
      name: "Communication",
      icon: '<img src="./assests/communication.png" alt="Communication" />',
      subcategories: [
        { name: "Internet", icon: '<img src="./assests/internet.png" alt="Internet" />' },
        { name: "Phone", icon: '<img src="./assests/phone.png" alt="Phone" />' },
        { name: "Software, Apps, Games", icon: '<img src="./assests/phone.png" alt="Software" />' },
        { name: "Postal Services", icon: '<img src="./assests/postal.png" alt="Postal Services" />' }
      ]
    },
    {
      name: "Financial Expenses",
      icon: '<img src="./assests/finanace.png" alt="Financial Expenses" />',
      subcategories: [
        { name: "Charges, Fees", icon: '<img src="./assests/fees.png" alt="Charges & Fees" />' },
        { name: "Child Support", icon: '<img src="./assests/child support.png" alt="Child Support" />' },
        { name: "Fines", icon: '<img src="./assests/fine.png" alt="Fines" />' },
        { name: "Insurances", icon: '<img src="./assests/life insurance.png" alt="Insurances" />' },
        { name: "Loan", icon: '<img src="./assests/loan.png" alt="Loan" />' },
        { name: "Taxes", icon: '<img src="./assests/taxes.png" alt="Taxes" />' }
      ]
    }
  ],
  income: [
    {
      name: "Coupons",
      icon: '<img src="./assests/coupons.png" alt="Coupons" />',
      subcategories: []
    },
    {
      name: "Gifts",
      icon: '<img src="./assests/gift.png" alt="Gifts" />',
      subcategories: []
    },
    {
      name: "Interests",
      icon: '<img src="./assests/interest.png" alt="Interests" />',
      subcategories: []
    },
    {
      name: "Lottery",
      icon: '<img src="./assests/lottery.png" alt="Lottery" />',
      subcategories: []
    },
    {
      name: "Refunds",
      icon: '<img src="./assests/refund.png" alt="Refunds" />',
      subcategories: []
    },
    {
      name: "Rental Income",
      icon: '<img src="./assests/rent (2).png" alt="Rental Income" />',
      subcategories: []
    },
    {
      name: "Prize Money",
      icon: '<img src="./assests/prize.png" alt="Prize Money" />',
      subcategories: []
    },
    {
      name: "Salary",
      icon: '<img src="./assests/salary.png" alt="Salary" />',
      subcategories: []
    }
  ]
};
// === Open Transaction Page ===
addBtn.addEventListener("click", () => {
  transactionPage.classList.remove("hidden");
  enteredAmount = "";
  amountValue.textContent = "0";
  selectedCategoryDiv.textContent = "Select Category";
  categoriesContainer.classList.add("hidden");
  categoriesContainer.innerHTML = "";
});

// === Close Page ===
closePage.addEventListener("click", () => {
  transactionPage.classList.add("hidden");
  enteredAmount = "";
  amountValue.textContent = "0";
  selectedCategory = "";
  selectedSubCategory = "";
  selectedCategoryDiv.textContent = "Select Category";
  categoriesContainer.classList.add("hidden");
  categoriesContainer.innerHTML = "";
});

// === Numpad Functionality ===
numpadBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent.trim();
    if(value === "⌫") enteredAmount = enteredAmount.slice(0,-1);
    else if(value === "="){
      try { enteredAmount = eval(enteredAmount)+""; } catch(e){ enteredAmount="0"; }
    } else enteredAmount += value;
    amountValue.textContent = enteredAmount || "0";
  });
});
// === Keyboard support for numpad ===
document.addEventListener("keydown", (e) => {
  const key = e.key;

  // Allow digits and dot
  if ((key >= "0" && key <= "9") || key === ".") {
    enteredAmount += key;
  }
  // Backspace
  else if (key === "Backspace") {
    enteredAmount = enteredAmount.slice(0, -1);
  }
  // Enter (optional: act like "=" button)
  else if (key === "Enter") {
    try {
      enteredAmount = eval(enteredAmount) + "";
    } catch (err) {
      enteredAmount = "0";
    }
  }

  // Update display
  amountValue.textContent = enteredAmount || "0";
});

// === Type Tabs ===
typeTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    typeTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentType = tab.dataset.type;
    selectedCategoryDiv.textContent = "Select Category";
    categoriesContainer.classList.add("hidden");
    categoriesContainer.innerHTML = "";
  });
});

// === Category Selection ===
selectedCategoryDiv.addEventListener("click", () => {
  if(categoriesContainer.classList.contains("hidden")){
    renderCategories(currentType);
    categoriesContainer.classList.remove("hidden");
  } else {
    categoriesContainer.classList.add("hidden");
    categoriesContainer.innerHTML = "";
  }
});

// === Render Categories ===
function renderCategories(type){
  categoriesContainer.innerHTML="";
  const catData = categoriesData[type];
  catData.forEach(cat=>{
    const div=document.createElement("div");
    div.className="category-item";
    div.innerHTML=`<div class="icon">${cat.icon}</div><div class="name">${cat.name}</div>`;
    div.addEventListener("click", e=>{
      e.stopPropagation();
      renderSubCategories(cat, type);
    });
    categoriesContainer.appendChild(div);
  });
}

// === Render Subcategories ===
function renderSubCategories(catObj,type){
  selectedCategory = catObj.name;
  categoriesContainer.innerHTML="";

  const backBtn = document.createElement("button");
  backBtn.textContent="← Back";
  backBtn.className="back-btn";
  backBtn.addEventListener("click", e=>{
    e.stopPropagation();
    renderCategories(type);
  });
  categoriesContainer.appendChild(backBtn);

  catObj.subcategories.forEach(sub=>{
    const div=document.createElement("div");
    div.className="subcategory-item";
    div.innerHTML=`<div class="icon">${sub.icon}</div><div class="name">${sub.name}</div>`;
    div.addEventListener("click", e=>{
      e.stopPropagation();
      selectedSubCategory = sub.name;
      selectedCategoryDiv.innerHTML = `${catObj.icon} ${selectedSubCategory}`;
      categoriesContainer.classList.add("hidden");
      categoriesContainer.innerHTML="";
    });
    categoriesContainer.appendChild(div);
  });
}

// === SAVE TRANSACTION ===
savePage.addEventListener("click", () => {
  if (!enteredAmount || !selectedCategory || (currentType === "expense" && !selectedSubCategory)) {
    alert("Please enter amount and select category!");
    return;
  }

  const email = localStorage.getItem('currentLoginEmail') || localStorage.getItem('currentSignupEmail');
  if (!email) return alert("No logged-in user found!");

  const today = new Date();
  const dateKey = today.toISOString().split('T')[0]; // YYYY-MM-DD format

  // Get existing transactions for this user
  let userTransactions = JSON.parse(localStorage.getItem(email + "_transactions") || "{}");

  // Initialize date array if not exist
  if (!userTransactions[dateKey]) userTransactions[dateKey] = [];

  // Add transaction
  userTransactions[dateKey].push({
    amount: parseFloat(enteredAmount),
    category: selectedCategory,
    subcategory: selectedSubCategory,
    type: currentType,
    time: today.toISOString() // store full timestamp too
  });

  // Save back to localStorage
  localStorage.setItem(email + "_transactions", JSON.stringify(userTransactions));
    if(currentType === "expense") checkBudgetLimit(selectedCategory, parseFloat(enteredAmount));

  // --- Update total balance ---
  updateTotalBalance(email);

  // Check budget for this category
   checkBudgetLimit(selectedCategory, parseFloat(enteredAmount));  
   
   
  alert("Transaction saved!");
  transactionPage.classList.add("hidden");

  // Reset input fields
  enteredAmount = "";
  amountValue.textContent = "0";
  selectedCategory = "";
  selectedSubCategory = "";
  selectedCategoryDiv.textContent = "Select Category";

  drawExpenseChart(); // update chart live
    // Go back to main/home page
  updateLineChart();
  transactionPage.classList.add("hidden");
  window.scrollTo(0,0); 
});


function checkBudgetLimit(category, amount) {
  const email = localStorage.getItem("currentLoginEmail") || localStorage.getItem("currentSignupEmail");
  if (!email) return;

const budgets = JSON.parse(localStorage.getItem(email + "_budgetLimits") || "{}");
 // no limit set for this category

  // Calculate total spent in this category
  const transactions = JSON.parse(localStorage.getItem(email + "_transactions") || "{}");
  let totalSpent = 0;
  for (const date in transactions) {
    transactions[date].forEach(t => {
      if (t.type === "expense" && t.category === category) {
        totalSpent += parseFloat(t.amount);
      }
    });
  }

  if (totalSpent > budgets[category]) {
    alert(`⚠️ Budget exceeded for ${category}! Limit: ₹${budgets[category]}, Spent: ₹${totalSpent}`);
  }
}


function updateTotalBalance() {
  // Get the logged-in user's email
  const email = localStorage.getItem("currentLoginEmail") || localStorage.getItem("currentSignupEmail");
  if (!email) return;

  // Get user data (from currentUserData)
  let userData = JSON.parse(localStorage.getItem("currentUserData"));
  if (!userData) return;

  // Get all transactions for this user
  const transactions = JSON.parse(localStorage.getItem(email + "_transactions") || "{}");

  // Start from the user's starting money
  let totalBalance = parseFloat(userData.startingMoney) || 0;

  // Calculate income and expenses
  for (const date in transactions) {
    transactions[date].forEach(t => {
      const amount = parseFloat(t.amount);
      if (t.type === "income") totalBalance += amount;
      else if (t.type === "expense") totalBalance -= amount;
    });
  }

  // Save updated balance in both places
  userData.currentBalance = totalBalance;
  localStorage.setItem("currentUserData", JSON.stringify(userData));

  const emailData = JSON.parse(localStorage.getItem(email + "_data")) || {};
  emailData.currentBalance = totalBalance;
  localStorage.setItem(email + "_data", JSON.stringify(emailData));

  //  Update the top-right display immediately
  const moneyDisplay = document.getElementById("startingMoneyDisplay");
  if (moneyDisplay) {
      const currency = userData.currency || "₹";
      moneyDisplay.innerText = `${currency}${totalBalance.toFixed(2)}`;
  }

  return totalBalance;
}



document.addEventListener("DOMContentLoaded", () => {
  const email = localStorage.getItem("currentLoginEmail") || localStorage.getItem("currentSignupEmail") || "guest";
  const storageKey = `${email}_budgetLimits`;

  const getBudgets = () => JSON.parse(localStorage.getItem(storageKey) || "{}");

  const getUserTransactions = () => {
    const data = JSON.parse(localStorage.getItem(`${email}_transactions`) || "{}");
    let allTransactions = [];
    Object.values(data).forEach(dateArr => { allTransactions = allTransactions.concat(dateArr); });
    return allTransactions;
  }

  const tabs = document.querySelectorAll(".tabs .tab");
  const accountsSection = document.getElementById("accountsSection");
  const budgetContainer = document.querySelector(".budget-tracking-container");
  const budgetList = document.getElementById("budgetProgressList");
  const noBudgetsMessage = document.getElementById("noBudgetsMessage");
  const addBudgetBtn = document.getElementById("addBudgetBtn");

  // --- Tab Switching ---
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Update active tab
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      if (tab.dataset.target === "accountsSection") {
        accountsSection.classList.add("active");
        budgetContainer.style.display = "none";
      } else if (tab.dataset.target === "budgetsSection") {
        accountsSection.classList.remove("active");
        budgetContainer.style.display = "block";
        renderBudgetsTracking();
      }
    });
  });

  // --- Add Budget button ---
  addBudgetBtn.addEventListener("click", () => {
    window.location.href = "budgets.html";
  });

  // --- Render Budget Progress Bars ---
  function renderBudgetsTracking() {
    const budgets = getBudgets();
    const allTransactions = getUserTransactions();

    if (Object.keys(budgets).length === 0) {
      noBudgetsMessage.style.display = "block";
      budgetList.style.display = "none";
      budgetList.innerHTML = "";
      return;
    }

    noBudgetsMessage.style.display = "none";
    budgetList.style.display = "block";
    budgetList.innerHTML = "";

    Object.entries(budgets).forEach(([category, limit]) => {
      const spent = allTransactions
        .filter(t => t.type === "expense" && t.category === category)
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

      const percent = Math.min((spent / limit) * 100, 100);

      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${category}</strong>: ₹${spent} / ₹${limit}
        <div class="progress-bar-background">
          <div class="progress-bar-fill" style="width: ${percent}%; background-color: ${percent >= 100 ? 'red' : '#3dbd16ff'};"></div>
        </div>
      `;
      budgetList.appendChild(li);
    });
  }

  // --- Initialize ---
  budgetContainer.style.display = "none"; // hide budget tracking on page load
});




// === EXPENSE CHART ===
let expenseChart;
const ctx = document.getElementById('expenseDonut').getContext('2d');

function getExpenseDataFromLocalStorage(){
  const email = localStorage.getItem('currentLoginEmail') || localStorage.getItem('currentSignupEmail');
  if(!email) return {};

  // Fixed key to match savePage listener
  const transactions = JSON.parse(localStorage.getItem(`${email}_transactions`) || "{}");
  const expenseData = {};

  for(const date in transactions){
    transactions[date].forEach(t=>{
      if(t.type === "expense"){
        if(!expenseData[t.category]) expenseData[t.category] = { total:0, subcategories:{} };
        expenseData[t.category].total += parseFloat(t.amount);
        if(t.subcategory){
          if(!expenseData[t.category].subcategories[t.subcategory]) expenseData[t.category].subcategories[t.subcategory] = 0;
          expenseData[t.category].subcategories[t.subcategory] += parseFloat(t.amount);
        }
      }
    });
  }

  return expenseData;
}

function showSubcategories(expenseData, category){
  const subList = document.getElementById("subCategoryList");
  subList.innerHTML = "";
  if(!expenseData[category] || !expenseData[category].subcategories) return;
  const subs = expenseData[category].subcategories;
  if(Object.keys(subs).length === 0){
    subList.innerHTML = "<li>No subcategory expenses</li>";
    return;
  }
  for(const sub in subs){
    const li = document.createElement("li");
    li.textContent = `${sub}: ₹${subs[sub].toFixed(2)}`;
    subList.appendChild(li);
  }
}

function drawExpenseChart(){
  const expenseData = getExpenseDataFromLocalStorage();
  const categories = Object.keys(expenseData);
  let totals, chartLabels, colors;

  if(categories.length === 0){
    totals = [1];
    chartLabels = ["No Expenses"];
    colors = ["#FF0000"];
  } else {
    totals = categories.map(cat => expenseData[cat].total);
    chartLabels = categories;
    colors = [
      '#FF6384','#36A2EB','#FFCE56','#4BC0C0','#C45850',
      '#9966FF','#FF9F40','#8BC34A','#00BCD4','#E91E63'
    ].slice(0, categories.length);
  }

  if(expenseChart) expenseChart.destroy();

  // Total for center text and percentages
  const totalExpense = categories.length === 0 ? 0 :
    Object.values(expenseData).reduce((sum, cat) => sum + cat.total, 0);

  // Center text plugin
  const centerTextPlugin = {
    id: 'centerText',
    beforeDraw(chart) {
      const {ctx, width, height} = chart;
      ctx.save();
      ctx.font = 'bold 18px Bubblegum Sans';
      ctx.fillStyle = '#000';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const text = categories.length === 0 ? "No Expenses" : `₹${totalExpense.toFixed(2)}`;
      ctx.fillText(text, width / 2, height / 2);
    }
  };

  // Chart
  expenseChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: chartLabels,
      datasets: [{
        data: totals,
        backgroundColor: colors,
        borderWidth: 1,
        cutout: '70%'
      }]
    },
    options: {
      responsive: false,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context){
              const label = context.label;
              if(label === "No Expenses") return "No expenses added";

              const value = expenseData[label].total;
              const percent = totalExpense > 0 ? ((value / totalExpense) * 100).toFixed(1) : 0;
              
              // Get subcategory breakdown
              const subcats = expenseData[label].subcategories;
              let subText = "";
              if(subcats && Object.keys(subcats).length > 0){
                subText = "\n" + Object.entries(subcats).map(([sub, amt]) => `${sub}: ₹${amt.toFixed(2)}`).join("\n");
              }
              return `${label}: ₹${value.toFixed(2)} (${percent}%)`;
            }
          }
        }
      }
    },
    plugins: [centerTextPlugin]
  });

  // Update legend list
  const labelContainer = document.getElementById('categoryList');
  labelContainer.innerHTML = "";
  if(categories.length === 0){
    const li = document.createElement('li');
    li.textContent = "No Expenses";
    li.style.color = "red";
    labelContainer.appendChild(li);
  } else {
    categories.forEach((cat,index)=>{
      const li = document.createElement('li');
      li.style.display = 'flex';
      li.style.alignItems = 'center';
      li.style.cursor = 'pointer';
      li.style.marginBottom = '6px';

      // Colored square
      const colorBox = document.createElement('div');
      colorBox.style.width = '15px';
      colorBox.style.height = '15px';
      colorBox.style.backgroundColor = colors[index];
      colorBox.style.marginRight = '6px';

      // Category name + percentage
      const percentText = totalExpense > 0 ? ` (${((expenseData[cat].total / totalExpense)*100).toFixed(1)}%)` : '';
      const nameSpan = document.createElement('span');
      nameSpan.textContent = cat + percentText;

      li.appendChild(colorBox);
      li.appendChild(nameSpan);

      li.addEventListener('click',()=> showSubcategories(expenseData, cat));

      labelContainer.appendChild(li);
    });
  }
}

// Draw chart on load
window.addEventListener('DOMContentLoaded', drawExpenseChart);





// ====== LINE CHART  ======
let lineChart;
const currentUser = JSON.parse(localStorage.getItem("currentUserData"));
const email = currentUser?.email;

function initLineChart() {
  const lineCanvas = document.getElementById("lineChart");
  if (!lineCanvas) return console.error("No canvas with id 'lineChart' found!");
  
  const lineCtx = lineCanvas.getContext("2d");
  lineChart = new Chart(lineCtx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: 'Transaction Trend',
        data: [],
        borderColor: '#5996acff',
        backgroundColor: 'rgba(166, 208, 226, 0.31)',
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 4,
        fill: true
      }]
    },
    options: {
      responsive: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { title: { display: true, text: 'Date & Time' } },
        y: { title: { display: true, text: 'Balance' } }
      }
    }
  });

  updateLineChart(); // initial load
}
function updateLineChart() {
  const txKey = `${email}_transactions`;
  const txData = JSON.parse(localStorage.getItem(txKey)) || {};

  const allTxs = [];
  Object.entries(txData).forEach(([date, txs]) => {
    txs.forEach(tx => allTxs.push({ ...tx, date }));
  });

  allTxs.sort((a, b) => new Date(a.time) - new Date(b.time));

  let cumulative = parseFloat(currentUser.startingMoney) || 0;
  const labels = [];
  const values = [];

  allTxs.forEach(tx => {
    const amt = parseFloat(tx.amount) || 0;
    cumulative += (tx.type === "income" ? amt : -amt);
    labels.push(tx.date + " " + tx.time.split("T")[1].slice(0,5));
    values.push(cumulative);
  });

  if (!lineChart) return;
  lineChart.data.labels = labels;
  lineChart.data.datasets[0].data = values;

  // Limit X-axis to 5 labels
  lineChart.options.scales.x.ticks.callback = function(val, index) {
    const total = this.getLabels().length;
    if (total <= 5) return this.getLabels()[index]; // show all if <=5 points
    const step = Math.floor(total / 4); // 5 labels = first + last + 3 in between
    if (index % step === 0 || index === total - 1) return this.getLabels()[index];
    return '';
  };

  lineChart.update();
}




