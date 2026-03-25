let products = [
    { id: 1, code: "SP001", name: "Laptop Dell XPS 15", price: 25000000, },
    { id: 2, code: "SP002", name: "iPhone 15 Pro Max", price: 32900000, },
    { id: 3, code: "SP003", name: "Samsung Galaxy S24 Ultra", price: 28900000, },
    { id: 4, code: "SP004", name: "Tai nghe AirPods Pro 2", price: 5990000, },
    { id: 5, code: "SP005", name: "Bàn phím cơ Logitech MX Keys", price: 2990000, },
    { id: 6, code: "SP006", name: "Chuột không dây Logitech MX Master 3", price: 2490000, },
    { id: 7, code: "SP007", name: "Màn hình Dell UltraSharp U2720Q", price: 12900000, },
    { id: 8, code: "SP008", name: "MacBook Pro 14 inch M3", price: 45900000, },
    { id: 9, code: "SP009", name: "iPad Pro 12.9 inch M2", price: 28900000, },
    { id: 10, code: "SP010", name: "Loa Bluetooth JBL Flip 6", price: 3990000, },
];

let form = document.getElementById("product-form");
let tbody = document.getElementById("product-tbody");
let codeInput = document.getElementById("product-code");
let nameInput = document.getElementById("product-name");
let priceInput = document.getElementById("product-price");
let editIndex = -1;

function showProduct() {
    tbody.innerHTML = "";
    for (let i = 0; i < products.length; i++) {
        let p = products[i];
        let row = `
      <tr>
        <td>${i + 1}</td>
           <td>${p.code}</td>
        <td>${p.name}</td>
            <td>${p.price.toLocaleString("vi-VN")}</td>
        <td>
          <button onclick="editProduct(${i})">Sửa</button>
          <button onclick="deleteProduct(${i})">Xóa</button>
           </td>
      </tr>
    `;
        tbody.innerHTML += row;
    }
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    let code = codeInput.value;
    let name = nameInput.value;
    let price = priceInput.value;

    if (code === "") {
        alert("Mã sản phẩm không được để trống!");
        return;
    }

    if (name === "") {
        alert("Tên sản phẩm không được để trống!");
        return;
    }

    if (price === "" || price < 1000) {
        alert("Giá sản phẩm phải tối thiểu 1000");
        return;
    }
    let product = {
        code: code,
        name: name,
        price: Number(price)
    };
    if (editIndex === -1) {
        products.push(product);
        alert("Thêm sản phẩm thành công!");
    } else {
        products[editIndex] = product;
        editIndex = -1;
        alert("Sửa thành công!");
    }
    showProduct();
});
