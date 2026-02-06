// --- 1. SIGNUP & LOGIN ---
function handleSignup() {
    const user = document.getElementById('regUser').value;
    const pass = document.getElementById('regPass').value;
    if (user && pass) {
        localStorage.setItem('userData', JSON.stringify({ user, pass }));
        alert("Account-kaaga waa la sameeyay!");
        window.location.href = "login.html";
    } else { alert("Fadlan buuxi meelaha banaan!"); }
}

function handleLogin() {
    const user = document.getElementById('logUser').value;
    const pass = document.getElementById('logPass').value;
    const data = JSON.parse(localStorage.getItem('userData'));

    if (data && user === data.user && pass === data.pass) {
        window.location.href = "index.html";
    } else { alert("Username ama Password khaldan!"); }
}

// --- 2. BUDGET SYSTEM (Index Page) ---
let expenses = JSON.parse(localStorage.getItem('myExpenses')) || [];
const income = 2000;

function renderUI() {
    const list = document.getElementById('list');
    const expDisplay = document.getElementById('exp');
    const balDisplay = document.getElementById('bal');
    if (!list) return;

    list.innerHTML = "";
    let total = 0;
    expenses.forEach((e, i) => {
        total += e.price;
        list.innerHTML += `<li class="card" style="display:flex; justify-content:space-between; padding:10px;">
            ${e.name} - $${e.price} 
            <button onclick="deleteExp(${i})" style="background:none; color:red; border:none; cursor:pointer;">X</button>
        </li>`;
    });
    if(expDisplay) expDisplay.innerText = `$${total}`;
    if(balDisplay) {
        balDisplay.innerText = `$${income - total}`;
        balDisplay.style.color = (income - total) < 0 ? "red" : "var(--neon)";
    }
}

function add() {
    const name = document.getElementById('item').value;
    const price = parseFloat(document.getElementById('price').value);
    if (name && price) {
        expenses.push({ name, price });
        localStorage.setItem('myExpenses', JSON.stringify(expenses));
        renderUI();
    }
}

function deleteExp(i) {
    expenses.splice(i, 1);
    localStorage.setItem('myExpenses', JSON.stringify(expenses));
    renderUI();
}

window.onload = renderUI;
