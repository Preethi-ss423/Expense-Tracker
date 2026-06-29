// Get HTML elements
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");

const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transactionList");

// Store all transactions
let transactions = [];

// When the button is clicked
addBtn.addEventListener("click", function () {

    // Get values from input fields
    const desc = description.value;
    const amt = Number(amount.value);
    const transType = type.value;
    const transCategory = category.value;

    // Check if fields are empty
    if (desc === "" || amt <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    // Create a transaction object
    const transaction = {
        description: desc,
        amount: amt,
        type: transType,
        category: transCategory
    };

    // Add it to the array
    transactions.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));

     displayTransactions();
     updateSummary();
     updateChart();

console.log(transactions);

    // Clear input fields
    description.value = "";
    amount.value = "";
});

// Display all transactions
function displayTransactions() {

    // Clear old list
    transactionList.innerHTML = "";

    // Loop through all transactions
    transactions.forEach(function(transaction) {

        const li = document.createElement("li");

        if (transaction.type === "income") {
            li.innerHTML =
                `${transaction.description} (+₹${transaction.amount})`;
        } else {
            li.innerHTML =
                `${transaction.description} (-₹${transaction.amount})`;
        }

        transactionList.appendChild(li);
    });

}

// Update Balance, Income and Expense
function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

    });

    balance.textContent = "₹" + (totalIncome - totalExpense);
    income.textContent = "₹" + totalIncome;
    expense.textContent = "₹" + totalExpense;

}
let chart;

// Create or Update Pie Chart
function updateChart() {

    const expenseData = {};

    transactions.forEach(function(transaction) {

        if (transaction.type === "expense") {

            if (expenseData[transaction.category]) {
                expenseData[transaction.category] += transaction.amount;
            } else {
                expenseData[transaction.category] = transaction.amount;
            }

        }

    });

    const labels = Object.keys(expenseData);
    const data = Object.values(expenseData);

    if (chart) {
        chart.destroy();
    }

    const ctx = document.getElementById("expenseChart").getContext("2d");

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                data: data
            }]
        }
    });

}

// Load saved transactions
const savedTransactions = localStorage.getItem("transactions");

if (savedTransactions) {
    transactions = JSON.parse(savedTransactions);

    displayTransactions();
    updateSummary();
}