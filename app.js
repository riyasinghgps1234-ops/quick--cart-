
// GLOBAL STATE
let products = [];
let cartCount = 0;
let favorites = [];

//FETCH PRODUCTS
async function fetchProducts() {
  try {
    showLoader();

    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) throw new Error("API failed");

    const data = await res.json();

    products = data;

    renderProducts(products);
    loadCategories(products);

  } catch (error) {
    showError("Failed to load products ❌");
    console.log(error);
  }
}

//LOADER
function showLoader() {
  document.getElementById("productList").innerHTML = "Loading...";
}

//ERROR
function showError(msg) {
  document.getElementById("productList").innerHTML =
    `<p class="text-danger">${msg}</p>`;
}

//RENDER PRODUCTS
function renderProducts(data) {
  const container = document.getElementById("productList");

  document.getElementById("count").innerText =
    `Showing ${data.length} products`;

  if (!data || data.length === 0) {
    container.innerHTML = "<h4>No products found </h4>";
    return;
  }

  container.innerHTML = "";

  data.forEach(p => {
    container.innerHTML += `
      <div class="col-md-3 col-sm-6 mb-3">
        <div class="card h-100 p-2">

          <img src="${p.image}" height="150" style="object-fit:contain" />

          <h6>${p.title.slice(0, 40)}</h6>
          <p><b>$${p.price}</b></p>
          <p class="text-muted">${p.category}</p>

          <button onclick="toggleFavorite(${p.id})">
            ❤️
          </button>

          <button onclick="viewProduct(${p.id})">
            👁 View
          </button>

          <button class="btn btn-primary btn-sm"
            onclick="addToCart(event)">
            Add to Cart
          </button>

        </div>
      </div>
    `;
  });
}

// VIEW PRODUCT (DETAIL PAGE)
function viewProduct(id) {
  const item = products.find(p => p.id === id);

  document.getElementById("productList").innerHTML = `
    <div>
      <h2>${item.title}</h2>
      <img src="${item.image}" width="200"/>
      <p>${item.description}</p>
      <p><b>Price:</b> $${item.price}</p>

      <button onclick="goBack()">⬅ Back</button>
    </div>
  `;
}

//BACK BUTTON
function goBack() {
  renderProducts(products);
}

//FAVORITE
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
  } else {
    favorites.push(id);
  }

  console.log("Favorites:", favorites);
}

// CATEGORY
function loadCategories(data) {
  const select = document.getElementById("category");

  const categories = [...new Set(data.map(p => p.category))];

  select.innerHTML = `<option value="">All Categories</option>`;

  categories.forEach(c => {
    select.innerHTML += `<option value="${c}">${c}</option>`;
  });
}

// FILTER
function filterProducts() {
  let filtered = [...products];

  const searchValue = document.getElementById("search").value.toLowerCase();
  const categoryValue = document.getElementById("category").value;
  const sortValue = document.getElementById("sort").value;

  if (searchValue) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(searchValue)
    );
  }

  if (categoryValue) {
    filtered = filtered.filter(p => p.category === categoryValue);
  }

  if (sortValue === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sortValue === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

// CART
function addToCart(event) {
  event.stopPropagation();

  cartCount++;
  document.getElementById("cartCount").innerText = cartCount;
}

// EVENTS
document.getElementById("search").addEventListener("input", filterProducts);
document.getElementById("category").addEventListener("change", filterProducts);
document.getElementById("sort").addEventListener("change", filterProducts);

//  START
fetchProducts();