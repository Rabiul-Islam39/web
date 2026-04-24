let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Add Transaction
function addTransaction() {
    const text = document.getElementById("text").value;
    const amount = document.getElementById("amount").value;

    if (text === "" || amount === "") return;

    const transaction = {
        id: Date.now(),
        text,
        amount: +amount,
        date: new Date().toLocaleDateString()
    };

    transactions.push(transaction);
    updateUI();
    saveData();

    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";
}

// Update UI
function updateUI() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    transactions.forEach(t => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div>
                <strong>${t.text}</strong><br>
                <span>${t.date}</span>
            </div>
            <div>
                ${t.amount}
                <button class="delete-btn" onclick="deleteTransaction(${t.id})">x</button>
            </div>
        `;

        list.appendChild(li);
    });

    updateBalance();
}

// Balance Calculation
function updateBalance() {
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((a, b) => a + b, 0);
    const income = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
    const expense = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0);

    document.getElementById("balance").innerText = "$" + total;
    document.getElementById("income").innerText = "$" + income;
    document.getElementById("expense").innerText = "$" + Math.abs(expense);
}

// Delete
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateUI();
    saveData();
}

// Save to localStorage
function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Dark Mode Toggle
document.getElementById("toggleMode").onclick = () => {
    document.body.classList.toggle("dark");
};

// Init
updateUI();