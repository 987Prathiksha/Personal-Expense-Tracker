const expenseForm =
    document.getElementById("expenseForm");

const descriptionInput =
    document.getElementById("description");

const amountInput =
    document.getElementById("amount");

const typeInput =
    document.getElementById("type");

const categoryInput =
    document.getElementById("category");

const dateInput =
    document.getElementById("date");

const transactionList =
    document.getElementById("transactionList");

const balanceElement =
    document.getElementById("balance");

const incomeElement =
    document.getElementById("income");

const expensesElement =
    document.getElementById("expenses");

const searchInput =
    document.getElementById("search");

const filterCategory =
    document.getElementById("filterCategory");

const filterType =
    document.getElementById("filterType");

const budgetInput =
    document.getElementById("budget");

const saveBudgetButton =
    document.getElementById("saveBudget");

const budgetAmountElement =
    document.getElementById("budgetAmount");

const budgetSpentElement =
    document.getElementById("budgetSpent");

const budgetRemainingElement =
    document.getElementById("budgetRemaining");

const darkModeButton =
    document.getElementById("darkModeBtn");

const expenseChartCanvas =
    document.getElementById("expenseChart");

const monthlyChartCanvas =
    document.getElementById("monthlyChart");

const exportCSVButton =
    document.getElementById("exportCSV");


// Dashboard

const totalTransactionsElement =
    document.getElementById(
        "totalTransactions"
    );

const monthlySpendingElement =
    document.getElementById(
        "monthlySpending"
    );

const monthlyIncomeElement =
    document.getElementById(
        "monthlyIncome"
    );

const topCategoryElement =
    document.getElementById(
        "topCategory"
    );


// Recent transactions

const recentTransactionsElement =
    document.getElementById(
        "recentTransactions"
    );


// Monthly summary

const summaryMonthlyIncomeElement =
    document.getElementById(
        "summaryMonthlyIncome"
    );

const summaryMonthlyExpensesElement =
    document.getElementById(
        "summaryMonthlyExpenses"
    );

const summaryMonthlyBalanceElement =
    document.getElementById(
        "summaryMonthlyBalance"
    );


// Smart insights

const highestExpenseElement =
    document.getElementById(
        "highestExpense"
    );

const insightTopCategoryElement =
    document.getElementById(
        "insightTopCategory"
    );

const monthlyChangeElement =
    document.getElementById(
        "monthlyChange"
    );

const savingsAmountElement =
    document.getElementById(
        "savingsAmount"
    );

const financialInsightElement =
    document.getElementById(
        "financialInsight"
    );


// ========================================
// LOCAL STORAGE
// ========================================

let transactions =
    JSON.parse(
        localStorage.getItem("transactions")
    ) || [];

let budget =
    Number(
        localStorage.getItem("budget")
    ) || 0;

let expenseChart = null;

let monthlyChart = null;


// ========================================
// TODAY'S DATE
// ========================================

const today =
    new Date()
        .toISOString()
        .split("T")[0];

dateInput.value = today;


// ========================================
// DARK MODE
// ========================================

const savedDarkMode =
    localStorage.getItem("darkMode");

if (savedDarkMode === "true") {

    document.body.classList.add(
        "dark-mode"
    );

    darkModeButton.textContent =
        "☀️ Light Mode";
}


// ========================================
// ADD TRANSACTION
// ========================================

expenseForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const description =
            descriptionInput.value.trim();

        const amount =
            Number(amountInput.value);

        const type =
            typeInput.value;

        const category =
            categoryInput.value;

        const date =
            dateInput.value;


        if (description === "") {

            alert(
                "Please enter a description."
            );

            return;
        }


        if (
            amount <= 0 ||
            isNaN(amount)
        ) {

            alert(
                "Please enter a valid amount."
            );

            return;
        }


        if (date === "") {

            alert(
                "Please select a date."
            );

            return;
        }


        const transaction = {

            id: Date.now(),

            description:
                description,

            amount:
                amount,

            type:
                type,

            category:
                category,

            date:
                date

        };


        transactions.push(
            transaction
        );

        saveTransactions();

        refreshApp();


        expenseForm.reset();

        dateInput.value =
            today;
    }
);


// ========================================
// SAVE TRANSACTIONS
// ========================================

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}


// ========================================
// DISPLAY TRANSACTIONS
// ========================================

function displayTransactions() {

    transactionList.innerHTML = "";


    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();

    const selectedCategory =
        filterCategory.value;

    const selectedType =
        filterType.value;


    let filteredTransactions =
        transactions.filter(
            function(transaction) {

                const matchesSearch =
                    transaction.description
                        .toLowerCase()
                        .includes(
                            searchText
                        );


                const matchesCategory =
                    selectedCategory ===
                        "all" ||
                    transaction.category ===
                        selectedCategory;


                const matchesType =
                    selectedType ===
                        "all" ||
                    transaction.type ===
                        selectedType;


                return (
                    matchesSearch &&
                    matchesCategory &&
                    matchesType
                );
            }
        );


    filteredTransactions.reverse();


    if (
        filteredTransactions.length === 0
    ) {

        transactionList.innerHTML = `

            <li class="empty-message">
                No transactions found.
            </li>

        `;

        return;
    }


    filteredTransactions.forEach(
        function(transaction) {

            const li =
                document.createElement("li");

            li.className =
                "transaction";


            const sign =
                transaction.type ===
                    "income"
                    ? "+"
                    : "-";


            const amountClass =
                transaction.type ===
                    "income"
                    ? "income-amount"
                    : "expense-amount";


            li.innerHTML = `

                <div class="transaction-info">

                    <h3>
                        ${escapeHTML(
                            transaction.description
                        )}
                    </h3>

                    <p>
                        ${transaction.category}
                        •
                        ${formatDate(
                            transaction.date
                        )}
                    </p>

                </div>


                <div class="transaction-actions">

                    <strong
                        class="${amountClass}"
                    >
                        ${sign}₹${transaction.amount
                            .toLocaleString(
                                "en-IN"
                            )}
                    </strong>


                    <button
                        class="edit-btn"
                        onclick="editTransaction(
                            ${transaction.id}
                        )"
                    >
                        ✏️ Edit
                    </button>


                    <button
                        class="delete-btn"
                        onclick="deleteTransaction(
                            ${transaction.id}
                        )"
                    >
                        🗑️ Delete
                    </button>

                </div>

            `;


            transactionList.appendChild(
                li
            );
        }
    );
}


// ========================================
// UPDATE TOTAL SUMMARY
// ========================================

function updateSummary() {

    let totalIncome = 0;

    let totalExpenses = 0;


    transactions.forEach(
        function(transaction) {

            if (
                transaction.type ===
                "income"
            ) {

                totalIncome +=
                    transaction.amount;

            } else {

                totalExpenses +=
                    transaction.amount;
            }
        }
    );


    const balance =
        totalIncome -
        totalExpenses;


    incomeElement.textContent =
        "₹" +
        totalIncome.toLocaleString(
            "en-IN"
        );


    expensesElement.textContent =
        "₹" +
        totalExpenses.toLocaleString(
            "en-IN"
        );


    balanceElement.textContent =
        "₹" +
        balance.toLocaleString(
            "en-IN"
        );
}


// ========================================
// DELETE TRANSACTION
// ========================================

function deleteTransaction(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this transaction?"
        );


    if (!confirmDelete) {
        return;
    }


    transactions =
        transactions.filter(
            function(transaction) {

                return (
                    transaction.id !== id
                );
            }
        );


    saveTransactions();

    refreshApp();
}


// ========================================
// EDIT TRANSACTION
// ========================================

function editTransaction(id) {

    const transaction =
        transactions.find(
            function(item) {

                return item.id === id;
            }
        );


    if (!transaction) {
        return;
    }


    descriptionInput.value =
        transaction.description;

    amountInput.value =
        transaction.amount;

    typeInput.value =
        transaction.type;

    categoryInput.value =
        transaction.category;

    dateInput.value =
        transaction.date;


    transactions =
        transactions.filter(
            function(item) {

                return item.id !== id;
            }
        );


    saveTransactions();

    refreshApp();


    document
        .querySelector(".form-section")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// ========================================
// SEARCH & FILTERS
// ========================================

searchInput.addEventListener(
    "input",
    displayTransactions
);

filterCategory.addEventListener(
    "change",
    displayTransactions
);

filterType.addEventListener(
    "change",
    displayTransactions
);


// ========================================
// CURRENT MONTH
// ========================================

function getCurrentMonth() {

    const date =
        new Date();


    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    return `${year}-${month}`;
}


// ========================================
// DASHBOARD
// ========================================

function updateDashboard() {

    const currentMonth =
        getCurrentMonth();


    totalTransactionsElement.textContent =
        transactions.length;


    let monthlyIncome = 0;

    let monthlyExpenses = 0;


    const categoryTotals = {};


    transactions.forEach(
        function(transaction) {

            if (
                !transaction.date.startsWith(
                    currentMonth
                )
            ) {
                return;
            }


            if (
                transaction.type ===
                "income"
            ) {

                monthlyIncome +=
                    transaction.amount;

            } else {

                monthlyExpenses +=
                    transaction.amount;


                if (
                    !categoryTotals[
                        transaction.category
                    ]
                ) {

                    categoryTotals[
                        transaction.category
                    ] = 0;
                }


                categoryTotals[
                    transaction.category
                ] +=
                    transaction.amount;
            }
        }
    );


    monthlySpendingElement.textContent =
        "₹" +
        monthlyExpenses.toLocaleString(
            "en-IN"
        );


    monthlyIncomeElement.textContent =
        "₹" +
        monthlyIncome.toLocaleString(
            "en-IN"
        );


    let topCategory =
        "None";

    let highestAmount = 0;


    Object.keys(
        categoryTotals
    ).forEach(
        function(category) {

            if (
                categoryTotals[category] >
                highestAmount
            ) {

                highestAmount =
                    categoryTotals[
                        category
                    ];

                topCategory =
                    category;
            }
        }
    );


    if (topCategory !== "None") {

        topCategoryElement.textContent =
            `${topCategory} (₹${highestAmount.toLocaleString(
                "en-IN"
            )})`;

    } else {

        topCategoryElement.textContent =
            "None";
    }
}


// ========================================
// RECENT TRANSACTIONS
// ========================================

function updateRecentTransactions() {

    recentTransactionsElement.innerHTML =
        "";


    if (transactions.length === 0) {

        recentTransactionsElement.innerHTML =
            `

            <p class="empty-message">
                No recent transactions
            </p>

        `;

        return;
    }


    const recent =
        [...transactions]
            .sort(
                function(a, b) {

                    return b.id - a.id;
                }
            )
            .slice(0, 5);


    recent.forEach(
        function(transaction) {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "recent-transaction";


            const sign =
                transaction.type ===
                    "income"
                    ? "+"
                    : "-";


            const amountClass =
                transaction.type ===
                    "income"
                    ? "income-amount"
                    : "expense-amount";


            div.innerHTML = `

                <div>

                    <strong>
                        ${escapeHTML(
                            transaction.description
                        )}
                    </strong>

                    <small>
                        ${transaction.category}
                        •
                        ${formatDate(
                            transaction.date
                        )}
                    </small>

                </div>


                <strong
                    class="${amountClass}"
                >
                    ${sign}₹${transaction.amount
                        .toLocaleString(
                            "en-IN"
                        )}
                </strong>

            `;


            recentTransactionsElement
                .appendChild(div);
        }
    );
}


// ========================================
// MONTHLY SUMMARY
// ========================================

function updateMonthlySummary() {

    const currentMonth =
        getCurrentMonth();


    let monthlyIncome = 0;

    let monthlyExpenses = 0;


    transactions.forEach(
        function(transaction) {

            if (
                !transaction.date.startsWith(
                    currentMonth
                )
            ) {
                return;
            }


            if (
                transaction.type ===
                "income"
            ) {

                monthlyIncome +=
                    transaction.amount;

            } else {

                monthlyExpenses +=
                    transaction.amount;
            }
        }
    );


    const monthlyBalance =
        monthlyIncome -
        monthlyExpenses;


    summaryMonthlyIncomeElement.textContent =
        "₹" +
        monthlyIncome.toLocaleString(
            "en-IN"
        );


    summaryMonthlyExpensesElement.textContent =
        "₹" +
        monthlyExpenses.toLocaleString(
            "en-IN"
        );


    summaryMonthlyBalanceElement.textContent =
        "₹" +
        monthlyBalance.toLocaleString(
            "en-IN"
        );
}


// ========================================
// SAVE BUDGET
// ========================================

saveBudgetButton.addEventListener(
    "click",
    function() {

        const newBudget =
            Number(
                budgetInput.value
            );


        if (
            newBudget < 0 ||
            isNaN(newBudget)
        ) {

            alert(
                "Please enter a valid budget."
            );

            return;
        }


        budget =
            newBudget;


        localStorage.setItem(
            "budget",
            budget
        );


        updateBudget();

        updateSmartInsights();


        budgetInput.value = "";
    }
);


// ========================================
// UPDATE BUDGET
// ========================================

function updateBudget() {

    const currentMonth =
        getCurrentMonth();


    let spent = 0;


    transactions.forEach(
        function(transaction) {

            if (
                transaction.type ===
                    "expense" &&
                transaction.date.startsWith(
                    currentMonth
                )
            ) {

                spent +=
                    transaction.amount;
            }
        }
    );


    const remaining =
        budget - spent;


    budgetAmountElement.textContent =
        "₹" +
        budget.toLocaleString(
            "en-IN"
        );


    budgetSpentElement.textContent =
        "₹" +
        spent.toLocaleString(
            "en-IN"
        );


    if (remaining < 0) {

        budgetRemainingElement.style.color =
            "red";


        budgetRemainingElement.textContent =
            "⚠️ ₹" +
            Math.abs(
                remaining
            ).toLocaleString(
                "en-IN"
            ) +
            " Over Budget";

    } else {

        budgetRemainingElement.style.color =
            "";


        budgetRemainingElement.textContent =
            "₹" +
            remaining.toLocaleString(
                "en-IN"
            );
    }
}


// ========================================
// SMART SPENDING INSIGHTS
// ========================================

function updateSmartInsights() {

    const currentMonth =
        getCurrentMonth();


    const previousMonth =
        getPreviousMonth();


    let currentMonthIncome = 0;

    let currentMonthExpenses = 0;

    let previousMonthExpenses = 0;


    let highestExpense =
        null;


    const categoryTotals = {};


    transactions.forEach(
        function(transaction) {

            if (
                transaction.type ===
                "expense"
            ) {

                if (
                    !highestExpense ||
                    transaction.amount >
                    highestExpense.amount
                ) {

                    highestExpense =
                        transaction;
                }
            }


            if (
                transaction.date.startsWith(
                    currentMonth
                )
            ) {

                if (
                    transaction.type ===
                    "income"
                ) {

                    currentMonthIncome +=
                        transaction.amount;

                } else {

                    currentMonthExpenses +=
                        transaction.amount;


                    if (
                        !categoryTotals[
                            transaction.category
                        ]
                    ) {

                        categoryTotals[
                            transaction.category
                        ] = 0;
                    }


                    categoryTotals[
                        transaction.category
                    ] +=
                        transaction.amount;
                }
            }


            if (
                transaction.date.startsWith(
                    previousMonth
                ) &&
                transaction.type ===
                    "expense"
            ) {

                previousMonthExpenses +=
                    transaction.amount;
            }
        }
    );


    // ------------------------------------
    // HIGHEST EXPENSE
    // ------------------------------------

    if (highestExpense) {

        highestExpenseElement.textContent =
            `₹${highestExpense.amount.toLocaleString(
                "en-IN"
            )} — ${highestExpense.description}`;

    } else {

        highestExpenseElement.textContent =
            "No expenses";
    }


    // ------------------------------------
    // TOP CATEGORY
    // ------------------------------------

    let topCategory =
        "None";

    let topCategoryAmount =
        0;


    Object.keys(
        categoryTotals
    ).forEach(
        function(category) {

            if (
                categoryTotals[category] >
                topCategoryAmount
            ) {

                topCategoryAmount =
                    categoryTotals[
                        category
                    ];

                topCategory =
                    category;
            }
        }
    );


    if (topCategory !== "None") {

        insightTopCategoryElement.textContent =
            `${topCategory} — ₹${topCategoryAmount.toLocaleString(
                "en-IN"
            )}`;

    } else {

        insightTopCategoryElement.textContent =
            "No expenses";
    }


    // ------------------------------------
    // MONTHLY CHANGE
    // ------------------------------------

    if (
        currentMonthExpenses === 0 &&
        previousMonthExpenses === 0
    ) {

        monthlyChangeElement.textContent =
            "No data";

    } else if (
        previousMonthExpenses === 0
    ) {

        monthlyChangeElement.textContent =
            "New spending";

    } else {

        const change =
            currentMonthExpenses -
            previousMonthExpenses;


        const percentage =
            Math.abs(change) /
            previousMonthExpenses *
            100;


        if (change > 0) {

            monthlyChangeElement.textContent =
                `↑ ${percentage.toFixed(
                    1
                )}%`;

        } else if (change < 0) {

            monthlyChangeElement.textContent =
                `↓ ${percentage.toFixed(
                    1
                )}%`;

        } else {

            monthlyChangeElement.textContent =
                "No change";
        }
    }


    // ------------------------------------
    // CURRENT MONTH SAVINGS
    // ------------------------------------

    const savings =
        currentMonthIncome -
        currentMonthExpenses;


    savingsAmountElement.textContent =
        "₹" +
        savings.toLocaleString(
            "en-IN"
        );


    if (savings < 0) {

        savingsAmountElement.style.color =
            "#dc3545";

    } else {

        savingsAmountElement.style.color =
            "#28a745";
    }


    // ------------------------------------
    // MAIN FINANCIAL INSIGHT
    // ------------------------------------

    let insight = "";


    if (
        transactions.length === 0
    ) {

        insight =
            "Add transactions to generate personalized spending insights.";

    } else if (
        currentMonthIncome === 0 &&
        currentMonthExpenses > 0
    ) {

        insight =
            `You have recorded ₹${currentMonthExpenses.toLocaleString(
                "en-IN"
            )} in expenses this month, but no income has been recorded for this month.`;

    } else if (
        savings < 0
    ) {

        insight =
            `Your current month's recorded expenses are ₹${Math.abs(
                savings
            ).toLocaleString(
                "en-IN"
            )} higher than your recorded income.`;

    } else if (
        budget > 0 &&
        currentMonthExpenses > budget
    ) {

        const overAmount =
            currentMonthExpenses -
            budget;


        insight =
            `Your recorded spending is ₹${overAmount.toLocaleString(
                "en-IN"
            )} above your monthly budget.`;

    } else if (
        previousMonthExpenses > 0 &&
        currentMonthExpenses >
        previousMonthExpenses
    ) {

        insight =
            `Your recorded spending is higher this month than last month. Your largest spending category is ${topCategory}.`;

    } else if (
        previousMonthExpenses > 0 &&
        currentMonthExpenses <
        previousMonthExpenses
    ) {

        insight =
            `Your recorded spending is lower this month than last month. Your largest spending category is ${topCategory}.`;

    } else if (
        savings > 0
    ) {

        insight =
            `You have recorded ₹${savings.toLocaleString(
                "en-IN"
            )} more income than expenses this month.`;

    } else {

        insight =
            "Your recorded income and expenses are currently balanced.";

    }


    financialInsightElement.textContent =
        insight;
}


// ========================================
// GET PREVIOUS MONTH
// ========================================

function getPreviousMonth() {

    const date =
        new Date();


    date.setMonth(
        date.getMonth() - 1
    );


    const year =
        date.getFullYear();


    const month =
        String(
            date.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    return `${year}-${month}`;
}


// ========================================
// DARK MODE
// ========================================

darkModeButton.addEventListener(
    "click",
    function() {

        document.body.classList.toggle(
            "dark-mode"
        );


        const isDarkMode =
            document.body.classList.contains(
                "dark-mode"
            );


        localStorage.setItem(
            "darkMode",
            isDarkMode
        );


        if (isDarkMode) {

            darkModeButton.textContent =
                "☀️ Light Mode";

        } else {

            darkModeButton.textContent =
                "🌙 Dark Mode";
        }


        updateChart();

        updateMonthlyChart();
    }
);


// ========================================
// CATEGORY CHART
// ========================================

function updateChart() {

    const categoryTotals = {};


    transactions.forEach(
        function(transaction) {

            if (
                transaction.type !==
                "expense"
            ) {

                return;
            }


            if (
                !categoryTotals[
                    transaction.category
                ]
            ) {

                categoryTotals[
                    transaction.category
                ] = 0;
            }


            categoryTotals[
                transaction.category
            ] +=
                transaction.amount;
        }
    );


    const labels =
        Object.keys(
            categoryTotals
        );


    const data =
        Object.values(
            categoryTotals
        );


    if (expenseChart) {

        expenseChart.destroy();

        expenseChart = null;
    }


    if (
        labels.length === 0
    ) {

        return;
    }


    expenseChart =
        new Chart(
            expenseChartCanvas,
            {

                type:
                    "doughnut",

                data: {

                    labels:
                        labels,

                    datasets: [

                        {

                            label:
                                "Expenses",

                            data:
                                data
                        }

                    ]
                },

                options: {

                    responsive:
                        true,

                    plugins: {

                        legend: {

                            position:
                                "bottom"
                        }
                    }
                }
            }
        );
}


// ========================================
// MONTHLY INCOME VS EXPENSE CHART
// ========================================

function updateMonthlyChart() {

    const monthlyData = {};


    transactions.forEach(
        function(transaction) {

            const month =
                transaction.date.substring(
                    0,
                    7
                );


            if (
                !monthlyData[month]
            ) {

                monthlyData[month] = {

                    income: 0,

                    expense: 0
                };
            }


            if (
                transaction.type ===
                "income"
            ) {

                monthlyData[
                    month
                ].income +=
                    transaction.amount;

            } else {

                monthlyData[
                    month
                ].expense +=
                    transaction.amount;
            }
        }
    );


    const months =
        Object.keys(
            monthlyData
        ).sort();


    const incomeData =
        months.map(
            function(month) {

                return monthlyData[
                    month
                ].income;
            }
        );


    const expenseData =
        months.map(
            function(month) {

                return monthlyData[
                    month
                ].expense;
            }
        );


    if (monthlyChart) {

        monthlyChart.destroy();

        monthlyChart = null;
    }


    if (
        months.length === 0
    ) {

        return;
    }


    const formattedMonths =
        months.map(
            function(month) {

                const parts =
                    month.split("-");


                const date =
                    new Date(
                        Number(parts[0]),
                        Number(parts[1]) - 1
                    );


                return date.toLocaleDateString(
                    "en-IN",
                    {

                        month:
                            "short",

                        year:
                            "numeric"
                    }
                );
            }
        );


    monthlyChart =
        new Chart(
            monthlyChartCanvas,
            {

                type:
                    "bar",

                data: {

                    labels:
                        formattedMonths,

                    datasets: [

                        {

                            label:
                                "Income",

                            data:
                                incomeData
                        },


                        {

                            label:
                                "Expenses",

                            data:
                                expenseData
                        }

                    ]
                },

                options: {

                    responsive:
                        true,

                    scales: {

                        y: {

                            beginAtZero:
                                true
                        }
                    },

                    plugins: {

                        legend: {

                            position:
                                "bottom"
                        }
                    }
                }
            }
        );
}


// ========================================
// EXPORT CSV
// ========================================

function exportCSV() {

    if (
        transactions.length === 0
    ) {

        alert(
            "There are no transactions to export."
        );

        return;
    }


    let csvContent =
        "Description,Amount,Type,Category,Date\n";


    transactions.forEach(
        function(transaction) {

            const row = [

                `"${transaction.description
                    .replace(
                        /"/g,
                        '""'
                    )}"`,

                transaction.amount,

                transaction.type,

                `"${transaction.category}"`,

                transaction.date

            ].join(",");


            csvContent +=
                row + "\n";
        }
    );


    const blob =
        new Blob(
            [csvContent],
            {
                type:
                    "text/csv;charset=utf-8;"
            }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href =
        url;


    link.download =
        "personal-expense-transactions.csv";


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );
}


exportCSVButton.addEventListener(
    "click",
    exportCSV
);


// ========================================
// FORMAT DATE
// ========================================

function formatDate(dateString) {

    const date =
        new Date(
            dateString +
            "T00:00:00"
        );


    return date.toLocaleDateString(
        "en-IN",
        {

            day:
                "2-digit",

            month:
                "short",

            year:
                "numeric"
        }
    );
}


// ========================================
// SECURITY
// ========================================

function escapeHTML(value) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        value;


    return div.innerHTML;
}


// ========================================
// REFRESH APP
// ========================================

function refreshApp() {

    displayTransactions();

    updateSummary();

    updateDashboard();

    updateRecentTransactions();

    updateMonthlySummary();

    updateBudget();

    updateChart();

    updateMonthlyChart();

    updateSmartInsights();
}


// ========================================
// INITIAL LOAD
// ========================================

refreshApp();

