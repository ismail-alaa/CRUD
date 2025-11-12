   var productNameInput = document.getElementById("productNameInput");
var productPriceInput = document.getElementById("productPriceInput");
var productCategoryInput = document.getElementById("productCategoryInput");
var productDescInput = document.getElementById("productDescInput");
var addBtn = document.getElementById("addUpdateProduct");

var mainIndex;
var productsArr = [];

if (localStorage.getItem("products") != null) {
  productsArr = JSON.parse(localStorage.getItem("products"));
  displayProducts();
}

function addProduct() {
  var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    description: productDescInput.value,
  };

  if (addBtn.innerHTML == "Add Product") {
    productsArr.push(product);
  } else {
    productsArr.splice(mainIndex, 1, product);
    addBtn.innerHTML = "Add Product";
  }

  localStorage.setItem("products", JSON.stringify(productsArr));
  displayProducts();
  clearInputs();
}



function deleteProduct(productIndex) {
  productsArr.splice(productIndex, 1);
  localStorage.setItem("products", JSON.stringify(productsArr));
  displayProducts();
}

function patchValues(productIndex) {
  mainIndex = productIndex;
  productNameInput.value = productsArr[productIndex].name;
  productPriceInput.value = productsArr[productIndex].price;
  productCategoryInput.value = productsArr[productIndex].category;
  productDescInput.value = productsArr[productIndex].description;

  addBtn.innerHTML = "Update Product";
}

function clearInputs() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productCategoryInput.value = "";
  productDescInput.value = "";
}


function displayProducts() {

   var searchTerm = document.getElementById("searchInput").value.trim().toLowerCase();
  var trs = "";
  for (var i = 0; i < productsArr.length; i++) {

     if (productsArr[i].name.toLowerCase().includes(searchTerm)) {
    trs += `
      <tr>
        <td>${i}</td>
        <td>${productsArr[i].name}</td>
        <td>${productsArr[i].price}</td>
        <td>${productsArr[i].category}</td>
        <td>${productsArr[i].description}</td>
        <td>
          <button class="btn btn-outline-warning" onclick="patchValues(${i})">Update</button>
        </td>
        <td>
          <button class="btn btn-outline-danger" onclick="deleteProduct(${i})">Delete</button>
        </td>
      </tr>`;
  }
}

  document.getElementById("tBody").innerHTML = trs;
}






