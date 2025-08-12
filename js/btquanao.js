const API_URL = 'https://dummyjson.com/products?limit=100';
let products = [];
let currentPage = 1;
const perPage = 10;

document.addEventListener("DOMContentLoaded", () => {
  fetchProducts();

  document.getElementById('sort').addEventListener('change', () => {
    applySorting();
  });
});

function fetchProducts() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      products = data.products;
      renderPagination();
      renderProducts();
      document.getElementById('result-count').textContent = `Showing ${perPage * (currentPage - 1) + 1}–${Math.min(currentPage * perPage, products.length)} of ${products.length} results`;
    })
    .catch(err => {
      console.error(err);
      document.getElementById('result-count').textContent = 'Failed to load products.';
    });
}

function renderProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  const start = (currentPage - 1) * perPage;
  const pageItems = products.slice(start, start + perPage);

  pageItems.forEach(product => {
    const stars = "★".repeat(Math.round(product.rating)) + "☆".repeat(5 - Math.round(product.rating));

    list.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card h-100">
          <img src="${product.thumbnail}" class="card-img-top" alt="${product.title}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${product.title}</h5>
            <div class="rating mb-2">${stars}</div>
            <p class="price mb-2">
              ${product.discountPercentage ? `<span class="old-price">£${product.price}</span>` : ''}
              £${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
            </p>
            <p class="card-text flex-grow-1">${product.description.substring(0, 70)}...</p>
            <button class="btn btn-sm btn-outline-primary mt-auto">Add to cart</button>
          </div>
        </div>
      </div>
    `;
  });
}

function renderPagination() {
  const totalPages = Math.ceil(products.length / perPage);
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    pagination.innerHTML += `
      <li class="page-item ${i === currentPage ? 'active' : ''}">
        <a class="page-link" href="#">${i}</a>
      </li>
    `;
  }

  document.querySelectorAll("#pagination a").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      currentPage = parseInt(e.target.textContent);
      renderProducts();
      renderPagination();
      document.getElementById('result-count').textContent = `Showing ${perPage * (currentPage - 1) + 1}–${Math.min(currentPage * perPage, products.length)} of ${products.length} results`;
    });
  });
}

function applySorting() {
  const sortValue = document.getElementById('sort').value;

  if (sortValue === 'price-asc') {
    products.sort((a, b) => a.price - b.price);
  } else if (sortValue === 'price-desc') {
    products.sort((a, b) => b.price - a.price);
  }

  currentPage = 1;
  renderPagination();
  renderProducts();
}
