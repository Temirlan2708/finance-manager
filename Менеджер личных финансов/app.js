let categories = JSON.parse(localStorage.getItem("categories")) || ["Еда", "Зарплата", "Транспорт"];
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

document.getElementById("addBtn").onclick = openModal;
renderCategories();
renderTransactions();
updateBalance();

function saveToStorage() {
    localStorage.setItem("categories", JSON.stringify(categories));
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function openModal() {
    document.getElementById("modal").style.display = "block";
    loadCategoriesIntoSelect();
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function loadCategoriesIntoSelect() {
    let select = document.getElementById("categorySelect");
    select.innerHTML = "";
    categories.forEach(cat => {
        let opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = cat;
        select.appendChild(opt);
    });
}

function addCategory() {
    let input = document.getElementById("newCategory");
    if (input.value.trim() === "") return;

    categories.push(input.value.trim());
    input.value = "";

    saveToStorage();
    renderCategories();
}

function renderCategories() {
    let container = document.getElementById("categoryList");
    container.innerHTML = "";

    categories.forEach((cat, index) => {
        let div = document.createElement("div");
        div.className = "category-item";

        div.innerHTML = `
            ${cat}
            <button class="delete-btn" onclick="deleteCategory(${index})">×</button>
        `;

        container.appendChild(div);
    });
}

function saveTransaction() {
    let type = document.getElementById("type").value;
    let amount = +document.getElementById("amount").value;
    let category = document.getElementById("categorySelect").value;
    let date = document.getElementById("date").value;
    let desc = document.getElementById("description").value;

    if (!amount || !date) return;

    transactions.push({
        id: Date.now(),
        type,
        amount,
        category,
        date,
        desc
    });

    saveToStorage();
    closeModal();
    renderTransactions();
    updateBalance();
}

function renderTransactions() {
    let history = document.getElementById("history");
    history.innerHTML = "";

    transactions.slice().reverse().forEach(t => {
        let div = document.createElement("div");
        div.className = "transaction";

        div.innerHTML = `
            <b>${t.type === "income" ? "Доход" : "Расход"}:</b> ${t.amount} ₸  
            | <b>${t.category}</b>  
            | ${t.date}  
            <br>
            Комментарий: ${t.desc}
            <hr>
        `;
        history.appendChild(div);
    });
}

function updateBalance() {
    let income = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    let expense = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    document.getElementById("balance").textContent = income - expense;
}

function deleteCategory(index) {
    const used = transactions.some(t => t.category === categories[index]);

    if (used) {
        alert("Нельзя удалить категорию, которая используется в операциях!");
        return;
    }

    categories.splice(index, 1);

    saveToStorage();
    renderCategories();
    loadCategoriesIntoSelect();
}

function clearHistory() {
    if (!confirm("Вы действительно хотите очистить всю историю?")) {
        return;
    }

    transactions = [];
    saveToStorage();
    renderTransactions();
    updateBalance();
}