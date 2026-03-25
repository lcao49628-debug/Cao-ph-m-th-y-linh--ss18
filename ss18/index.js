let products = [];
let currentEditId = null; 
let idCounter = 1;

function loadData() {
    try {
        products = JSON.parse(localStorage.getItem("products")) || [];
        idCounter = JSON.parse(localStorage.getItem("idCounter")) || 1;
    } catch (err) {
        products = [];
        idCounter = 1;
    }
}

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("idCounter", JSON.stringify(idCounter));
}

const formatMoney = (num) => num.toLocaleString("vi-VN") + " ₫";

function validate(name, category, price, quantity) {
    if (!name) return "Tên không được trống";
    if (!category) return "Chọn danh mục";
    if (quantity < 0 || isNaN(quantity)) return "Số lượng không hợp lệ";
    return null;
}

function getFormData() {
    return {
        name: document.getElementById("productName").value.trim(),
        category: document.getElementById("productCategory").value,
        price: +document.getElementById("productPrice").value, 
        quantity: +document.getElementById("productQuantity").value,
        description: document.getElementById("productDescription").value.trim()
    };
}

function resetForm() {
    document.getElementById("productForm").reset();
    currentEditId = null;

    document.getElementById("formTitle").innerText = "Thêm Sản Phẩm Mới";
    document.getElementById("submitBtn").innerText = "➕ Thêm Sản Phẩm";
    document.getElementById("cancelBtn").style.display = "none";
}

document.getElementById("productForm").onsubmit = function (e) {
    e.preventDefault();

    let data = getFormData();

    let error = validate(data.name, data.category, data.price, data.quantity);
    if (error) return alert(error);

    if (currentEditId !== null) {
        let p = products.find(item => item.id === currentEditId);
        if (p) Object.assign(p, data);
    } else {
        products.unshift({
            id: idCounter++,
            ...data
        });
    }

    saveData();
    resetForm();
    render();
};

function render() {
    const tbody = document.getElementById("productTableBody");
    const empty = document.getElementById("emptyState");

    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const cate = document.getElementById("filterCategory").value;

    let list = products.filter(p =>
        (p.name.toLowerCase().includes(keyword) ||
         p.description.toLowerCase().includes(keyword)) &&
        (!cate || p.category === cate)
    );

    if (!list.length) {
        tbody.innerHTML = "";
        empty.classList.add("show");
    } else {
        empty.classList.remove("show");

        let html = "";
        for (let p of list) {
            html += `
            <tr>
                <td>${p.id}</td>
                <td><strong>${p.name}</strong></td>
                <td>${p.category}</td>
                <td class="price">${formatMoney(p.price)}</td>
                <td class="quantity ${p.quantity < 10 ? "low-stock" : ""}">
                    ${p.quantity}
                </td>
                <td class="description">${p.description}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="editProduct(${p.id})">✏️</button>
                        <button class="btn-delete" onclick="deleteProduct(${p.id})">🗑️</button>
                    </div>
                </td>
            </tr>
            `;
        }
        tbody.innerHTML = html;
    }

    updateStats();
}

function editProduct(id) {
    let p = products.find(x => x.id === id);
    if (!p) return;

    currentEditId = id;

    document.getElementById("productName").value = p.name;
    document.getElementById("productCategory").value = p.category;
    document.getElementById("productPrice").value = p.price;
    document.getElementById("productQuantity").value = p.quantity;
    document.getElementById("productDescription").value = p.description;

    document.getElementById("formTitle").innerText = "Chỉnh Sửa Sản Phẩm";
    document.getElementById("submitBtn").innerText = "Cập Nhật";
    document.getElementById("cancelBtn").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("cancelBtn").onclick = resetForm;

function deleteProduct(id) {
    let p = products.find(x => x.id === id);
    if (!p) return;

    if (!confirm(`Xóa "${p.name}" ?`)) return;

    products = products.filter(x => x.id !== id);

    if (currentEditId === id) resetForm();

    saveData();
    render();
}

document.getElementById("clearAllBtn").onclick = function () {
    if (!confirm(" Xóa toàn bộ sản phẩm?")) return;

    products = [];
    idCounter = 1;

    localStorage.removeItem("products");
    localStorage.removeItem("idCounter");

    render();
};

document.getElementById("searchInput").oninput = render;
document.getElementById("filterCategory").onchange = render;

function updateStats() {
    const total = products.length;
    const totalQty = products.reduce((sum, p) => sum + p.quantity, 0);
    const totalVal = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    document.getElementById("totalProducts").innerText = total;
    document.getElementById("totalQuantity").innerText = totalQty;
    document.getElementById("totalValue").innerText = formatMoney(totalVal);
}

loadData();
render();