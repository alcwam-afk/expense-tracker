const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const transactionsList = document.getElementById("transactionsList");
const emptyMessage = document.getElementById("emptyMessage");
const clearAll = document.getElementById("clearAll");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function updateDashboard() {
    const total = expenses.reduce((sum, expense) => {
        return sum + expense.amount;
    }, 0);

    const count = expenses.length;

    const average = count > 0 ? total / count : 0;

    document.getElementById("totalBalance").textContent =
        total.toFixed(2) + " جنيه";

    document.getElementById("transactionsCount").textContent = count;

    document.getElementById("averageExpense").textContent =
        average.toFixed(2) + " جنيه";
}

function getCategoryIcon(category) {
    const icons = {
        "طعام": "🍔",
        "مواصلات": "🚗",
        "تسوق": "🛍️",
        "فواتير": "🧾",
        "ترفيه": "🎮",
        "أخرى": "💰"
    };

    return icons[category] || "💰";
}

function renderExpenses() {
    transactionsList.innerHTML = "";

    expenses.forEach(expense => {
        const item = document.createElement("div");
        item.className = "transaction";

        const icon = document.createElement("div");
        icon.className = "transaction-icon";
        icon.textContent = getCategoryIcon(expense.category);

        const info = document.createElement("div");
        info.className = "transaction-info";

        const name = document.createElement("h3");
        name.textContent = expense.name;

        const details = document.createElement("p");
        details.textContent = expense.category + " • " + expense.date;

        info.appendChild(name);
        info.appendChild(details);

        const amount = document.createElement("span");
        amount.className = "transaction-amount";
        amount.textContent = "-" + expense.amount.toFixed(2) + " جنيه";

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "حذف";

        deleteBtn.addEventListener("click", function() {
            expenses = expenses.filter(item => item.id !== expense.id);

            saveExpenses();
            renderExpenses();
        });

        item.append(icon, info, amount, deleteBtn);

        transactionsList.appendChild(item);
    });

    emptyMessage.style.display = expenses.length === 0 ? "block" : "none";

    updateDashboard();
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;

    if (!name || !Number.isFinite(amount) || amount <= 0 || !category) {
        alert("من فضلك أدخل بيانات صحيحة");
        return;
    }

    const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category,
        date: new Date().toLocaleDateString("ar-EG")
    };

    expenses.unshift(newExpense);

    saveExpenses();
    renderExpenses();

    expenseForm.reset();
    expenseName.focus();
});

clearAll.addEventListener("click", function() {
    if (expenses.length === 0) return;

    if (confirm("هل تريد حذف جميع المصروفات؟")) {
        expenses = [];

        saveExpenses();
        renderExpenses();
    }
});

renderExpenses();