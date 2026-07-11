console.log("Script loaded on payments.html");

// === Splash Screen ===
window.addEventListener('load', () => {
  const splash = document.getElementById('splash');
  const app = document.getElementById('app');
  if (!splash || !app) return; //If splash or app doesnt exist, stop

  setTimeout(() => {
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.style.display = 'none';
      app.classList.remove('hidden');
      navigate('landing'); // show landing page
    }, 500);
  }, 1500);
});


// === Page Navigation ===
function navigate(pageId) {
  const pages = document.querySelectorAll('.page');   //selects formlanding page
  pages.forEach(p => p.style.display = 'none');  // hides other formlanding pages except selected one
  const page = document.getElementById(pageId);
  if (page) page.style.display = 'flex';

  // Clear inputs & errors
  page?.querySelectorAll('input').forEach(i => i.value = '');  //clears old input
  page?.querySelectorAll('p').forEach(e => e.innerText = '');

  // Hide image for certain pages
  const imageSection = document.querySelector('.image-section');
  if (imageSection) {                                                  //removes slpash image on additional page
    imageSection.style.display = (pageId === 'few-steps' || pageId === 'additional-info') ? 'none' : 'block';
  }

  window.location.hash = pageId;
}
window.addEventListener('hashchange', () => navigate(location.hash.replace('#', '')));  //back arrow in brower

// === Login / Signup ===
function nextLoginEmail() {
  const email = document.getElementById('loginEmail').value.trim();
  if (!email) return document.getElementById('loginEmailError').innerText = "Enter email"; //error message
  localStorage.setItem('currentLoginEmail', email);
  navigate('login-password');
}
function login() {
  const email = localStorage.getItem('currentLoginEmail');
  const password = document.getElementById('loginPassword').value;
  const storedPassword = localStorage.getItem(email);
  const msg = document.getElementById('loginPasswordError');

  msg.innerText = '';

  if (!storedPassword) {
    msg.innerText = "No account found";
    return;
  }
  if (storedPassword !== password) {
    msg.innerText = "Wrong password";
    return;
  }

  // Password correct
  // Check if additional info is already saved
  const userData = JSON.parse(localStorage.getItem(email + "_data"));

  if (userData && userData.name && userData.currency && userData.startingMoney) {
    // Already filled setup means go directly to main page
    localStorage.setItem('currentUserData', JSON.stringify(userData));
    window.location.href = "main.html";
  } else {
    // Setup not completed → go to setup process
    afterLoginOrSignup();
  }
}


function nextSignupEmail() {
  const email = document.getElementById('signupEmail').value.trim();
  if (!email) return document.getElementById('signupEmailError').innerText = "Enter email";
  localStorage.setItem('currentSignupEmail', email);
  navigate('signup-password');
}
function signup() {
  const email = localStorage.getItem('currentSignupEmail');
  const password = document.getElementById('signupPassword').value;
  const error = document.getElementById('signupEmailError');

  if (!password) return alert("Enter password");
  localStorage.setItem(email, password);
  localStorage.removeItem('currentSignupEmail');
  alert("Account created successfully! Please log in.");
  navigate('landing');
}


function afterLoginOrSignup() {
  navigate('few-steps');
  setTimeout(() => navigate('additional-info'), 1500);
}

// === Additional Info ===
function saveAdditionalInfo() {
  const email = localStorage.getItem('currentLoginEmail') || localStorage.getItem('currentSignupEmail');
  const name = document.getElementById('userName').value.trim();
  const currency = document.querySelector("#currencySelect .selected").dataset.value;
  const startingMoney = document.getElementById('startingMoney').value.trim();

  if (!name || !currency || !startingMoney) return alert("Fill all fields!");
  const data = { name, currency, startingMoney, email };
localStorage.setItem(email + "_data", JSON.stringify(data));
localStorage.setItem('currentUserData', JSON.stringify(data));


  showWelcomePopup(name);
}

function showWelcomePopup(name) {
  document.getElementById('app').classList.add('blur');
  const popup = document.getElementById('welcome-popup');
  popup.classList.remove('hidden');
  document.getElementById('popupMessage').innerHTML = `Welcome, ${name} 😄<br>Let's start tracking your money`;
}

function closePopup() {
  document.getElementById('welcome-popup').classList.add('hidden');
  document.getElementById('app').classList.remove('blur');
  window.location.href = "main.html";
}

// === Currency Select ===
const customSelect = document.getElementById("currencySelect");
if (customSelect) {
  const selected = customSelect.querySelector(".selected");
  const optionsContainer = customSelect.querySelector(".options");
  optionsContainer.querySelectorAll("li").forEach(option => {
    option.addEventListener("click", () => {
      selected.textContent = option.textContent;
      selected.dataset.value = option.dataset.value;
      optionsContainer.style.display = "none";
    });
  });
  selected.addEventListener("click", () => {
    optionsContainer.style.display = optionsContainer.style.display === "block" ? "none" : "block";//after selecting an option close the dropdown
  });
  document.addEventListener("click", e => {
    if (!customSelect.contains(e.target)) optionsContainer.style.display = "none"; //clicked elsewhere close dropdown
  });
}
