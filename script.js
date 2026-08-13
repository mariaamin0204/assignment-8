const API_URL = 'https://fakestoreapi.com/products';

let products = [];
let filteredProducts = [];

// DOM Elements Selection
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('errorMessage');
const noResults = document.getElementById('noResults');

// Fetch Products from Public API
async function fetchProducts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('API response failed');
    
    products = await response.json();
    filteredProducts = [...products];

    populateCategories();
    renderProducts(filteredProducts);
    loader.classList.add('hidden');
  } catch (error) {
    console.error(error);
    loader.classList.add('hidden');
    errorMessage.classList.remove('hidden');
  }
}

// Populate Category Filter Dropdown
function populateCategories() {
  const categories = ['all', ...new Set(products.map(item => item.category))];
  categoryFilter.innerHTML = categories
    .map(cat => `<option value="${cat}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</option>`)
    .join('');
}

// Render Products Grid
function renderProducts(items) {
  productsGrid.innerHTML = '';

  if (items.length === 0) {
    noResults.classList.remove('hidden');
    return;
  } else {
    noResults.classList.add('hidden');
  }

  items.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
      <div class="img-box">
        <img src="${product.image}" alt="${product.title}" loading="lazy">
      </div>
      <div class="card-body">
        <span class="category-tag">${product.category}</span>
        <h3 class="product-title" title="${product.title}">${product.title}</h3>
        <div class="card-footer">
          <span class="price">$${product.price.toFixed(2)}</span>
          <span class="rating"><i class="fa-solid fa-star"></i> ${product.rating.rate}</span>
        </div>
      </div>
    `;

    productsGrid.appendChild(card);
  });
}

// Combined Search, Category & Sort Filter Function
function applyFilters() {
  const searchValue = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;
  const selectedSort = sortFilter.value;

  filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchValue);
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sorting
  if (selectedSort === 'low-high') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (selectedSort === 'high-low') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  renderProducts(filteredProducts);
}

// Event Listeners
searchInput.addEventListener('input', applyFilters);
categoryFilter.addEventListener('change', applyFilters);
sortFilter.addEventListener('change', applyFilters);

// Initial Load
fetchProducts();