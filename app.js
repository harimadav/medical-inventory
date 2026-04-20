// ===== SELECT ELEMENTS =====
const loginPage = document.getElementById("loginPage");
const dashboard = document.getElementById("dashboard");

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

// ===== FIXED CREDENTIALS =====
const USERNAME = "admin";
const PASSWORD = "1234";

// ===== CHECK LOGIN STATE ON LOAD =====
window.onload = function () {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
        showDashboard();
    } else {
        showLogin();
    }
};

// ===== LOGIN FUNCTION =====
loginBtn.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === USERNAME && password === PASSWORD) {
        localStorage.setItem("isLoggedIn", "true");
        showDashboard();
    } else {
        alert("Invalid Username or Password");
    }
});

// ===== LOGOUT FUNCTION =====
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    showLogin();
});

// ===== UI SWITCHING =====
function showDashboard() {
    loginPage.style.display = "none";
    dashboard.style.display = "block";
}

function showLogin() {
    loginPage.style.display = "flex";
    dashboard.style.display = "none";

    usernameInput.value = "";
    passwordInput.value = "";
}

// ================= INVENTORY SYSTEM =================

// ===== INPUT FIELDS =====
const medicineName = document.getElementById("medicineName");
const quantity = document.getElementById("quantity");
const unit = document.getElementById("unit");
const price = document.getElementById("price");
const currency = document.getElementById("currency");
const expiry = document.getElementById("expiry");
const batch = document.getElementById("batch");

const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("inventoryTable");

// ===== EDIT MODAL ELEMENTS =====
const editModal = document.getElementById("editModal");

const editName = document.getElementById("editName");
const editQuantity = document.getElementById("editQuantity");
const editUnit = document.getElementById("editUnit");
const editPrice = document.getElementById("editPrice");
const editCurrency = document.getElementById("editCurrency");
const editExpiry = document.getElementById("editExpiry");
const editBatch = document.getElementById("editBatch");

const saveEditBtn = document.getElementById("saveEditBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

let currentEditId = null;

// ===== ADD MEDICINE =====
addBtn.addEventListener("click", () => {
    const name = medicineName.value.trim();
    const qty = quantity.value.trim();
    const unitVal = unit.value.trim();
    const priceVal = price.value.trim();
    const currencyVal = currency.value.trim();
    const expiryVal = expiry.value;
    const batchVal = batch.value.trim();

    if (!name || !qty || !unitVal || !priceVal || !currencyVal) {
        alert("Please fill all required fields");
        return;
    }

    const data = {
        name,
        quantity: qty,
        unit: unitVal,
        price: priceVal,
        currency: currencyVal,
        expiry: expiryVal || "",
        batch: batchVal || ""
    };

    db.ref("items").push(data);

    medicineName.value = "";
    quantity.value = "";
    unit.value = "";
    price.value = "";
    currency.value = "";
    expiry.value = "";
    batch.value = "";
});

// ===== REAL-TIME FETCH =====
db.ref("items").on("value", (snapshot) => {
    tableBody.innerHTML = "";

    snapshot.forEach((child) => {
        const data = child.val();
        const key = child.key;

        const row = `
            <tr>
                <td>${data.name}</td>
                <td>${data.quantity} ${data.unit}</td>
                <td>${data.currency} ${data.price}</td>
                <td>${data.expiry || "-"}</td>
                <td>${data.batch || "-"}</td>
                <td>
                    <button class="edit-btn" onclick="openEdit('${key}')">Edit</button>
                </td>
            </tr>
        `;

        tableBody.innerHTML += row;
    });
});

// ===== OPEN EDIT MODAL =====
function openEdit(id) {
    currentEditId = id;

    db.ref("items/" + id).once("value", (snapshot) => {
        const data = snapshot.val();

        editName.value = data.name;
        editQuantity.value = data.quantity;
        editUnit.value = data.unit;
        editPrice.value = data.price;
        editCurrency.value = data.currency;
        editExpiry.value = data.expiry;
        editBatch.value = data.batch;

        editModal.style.display = "block";
    });
}

// ===== SAVE EDIT =====
saveEditBtn.addEventListener("click", () => {
    const updatedData = {
        name: editName.value.trim(),
        quantity: editQuantity.value.trim(),
        unit: editUnit.value.trim(),
        price: editPrice.value.trim(),
        currency: editCurrency.value.trim(),
        expiry: editExpiry.value,
        batch: editBatch.value.trim()
    };

    if (!updatedData.name || !updatedData.quantity || !updatedData.unit || !updatedData.price) {
        alert("Please fill required fields");
        return;
    }

    db.ref("items/" + currentEditId).update(updatedData);

    editModal.style.display = "none";
});

// ===== CLOSE MODAL =====
closeModalBtn.addEventListener("click", () => {
    editModal.style.display = "none";
});