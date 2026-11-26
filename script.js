
// Expense Tracker Lite

const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");
const message = document.getElementById("message");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Update Summary
function updateSummary() {

    const totalIncome = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const totalExpense = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = totalIncome - totalExpense;

    balanceElement.textContent = `₹${balance.toFixed(2)}`;
    incomeElement.textContent = `₹${totalIncome.toFixed(2)}`;
    expenseElement.textContent = `₹${totalExpense.toFixed(2)}`;
}

// Display Transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty-message">No transactions yet.</p>';
        return;
    }

    transactions.forEach(transaction => {

        const item = document.createElement("div");
        item.className = "transaction-item";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("h4");
        title.textContent = transaction.description;

        const date = document.createElement("p");
        date.textContent = transaction.date;

        info.append(title, date);

        const amount = document.createElement("span");
        amount.className = `transaction-amount ${transaction.type}`;

        const sign = transaction.type === "income" ? "+" : "-";
        amount.textContent = `${sign} ₹${transaction.amount.toFixed(2)}`;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        item.append(info, amount, deleteButton);

        transactionList.appendChild(item);

    });
}

// Add Transaction
transactionForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        message.textContent = "Please enter valid transaction details!";
        return;
    }

    const transaction = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        description,
        amount,
        type,
        date: new Date().toLocaleDateString()
    };

    transactions.unshift(transaction);

    saveTransactions();
    updateSummary();
    displayTransactions();

    message.textContent = "Transaction added successfully!";
    message.style.color = "#1686a8";

    transactionForm.reset();

});

// Delete Transaction
function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();
    updateSummary();
    displayTransactions();

    message.textContent = "Transaction deleted successfully!";
    message.style.color = "#d71927";

}

// Initial Display
updateSummary();
displayTransactions();
