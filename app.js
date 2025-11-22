function openSidebar() {
  document.getElementById("rightSidebar").style.right = "0";
}
function closeSidebar() {
  document.getElementById("rightSidebar").style.right = "-300px";
}
const adminPassword = "mahad";
function checkLogin() {
  const pass = document.getElementById("adminPass").value;

  if (pass === adminPassword) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("adminPanel").classList.remove("hidden");
    loadCategoryDropdown();
  } else {
    alert("Wrong Password");}}
function addCategory() {
  const name = document.getElementById("categoryName").value;
  if(name.length < 4) { 
    alert("Category name must be atleast  4 character long")
    return;}
  let categories = JSON.parse(localStorage.getItem("categories")) || [];
  categories.push({ name });
  localStorage.setItem("categories", JSON.stringify(categories));
  document.getElementById("categoryName").value = "";
  loadCategoryDropdown();
  alert("Category Added");}
function addProduct() {
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;
  const image = document.getElementById("productImage").value;
  const category = document.getElementById("productCategory").value;
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.push({ name, price, image, category });
  localStorage.setItem("products", JSON.stringify(products));
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productImage").value = "";
  alert("Product Added");}
function loadCategories() {
  const list = document.getElementById("categoryList");
  if (!list) return;
  let categories = JSON.parse(localStorage.getItem("categories")) || [];
  list.innerHTML = "";
  categories.forEach(cat => {
  list.innerHTML += `<div class="category-card">${cat.name}</div>`;});}
function loadProducts() {
  const list = document.getElementById("productList");
  if (!list) return;
  let products = JSON.parse(localStorage.getItem("products")) || [];
  list.innerHTML = "";
  products.forEach(p => {
    list.innerHTML += `
      <div class="product-card">
        <img src="${p.image}">
        <h1>${p.name}</h1>
        <p>Rs ${p.price}</p>
        <small>${p.category}</small>
      </div>`;});}
function loadCategoryDropdown() {
  const select = document.getElementById("productCategory");
  if (!select) return;
  let categories = JSON.parse(localStorage.getItem("categories")) || [];
  select.innerHTML = "";
  categories.forEach(cat => {
    select.innerHTML += `<option value="${cat.name}">${cat.name}</option>`;});}
loadCategories();
loadProducts();