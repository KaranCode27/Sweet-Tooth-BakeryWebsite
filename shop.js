// Shop Page JavaScript

// Product data will be loaded from HTML pages
let allProducts = [];
let currentCategory = 'all';
let currentSort = 'default';
let searchQuery = '';

// Map category names to HTML files
const categoryFiles = {
    'cakes': 'cakes.html',
    'sweets': 'sweets.html',
    'chocolates': 'chocolates.html',
    'bakery': 'bakery.html',
    'savouries': 'savouries.html'
};

// Fetch products from HTML pages using HTML elements with data attributes
async function loadProductsFromPages() {
    const productPromises = Object.values(categoryFiles).map(async (file) => {
        try {
            const response = await fetch(file);
            if (!response.ok) {
                console.warn(`Failed to load ${file}`);
                return [];
            }
            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const productsContainer = doc.getElementById('products-container');
            
            if (productsContainer) {
                const productItems = productsContainer.querySelectorAll('.product-item');
                const products = Array.from(productItems).map(item => {
                    return {
                        id: parseInt(item.getAttribute('data-id')),
                        name: item.getAttribute('data-name'),
                        price: parseInt(item.getAttribute('data-price')),
                        image: item.getAttribute('data-image'),
                        category: item.getAttribute('data-category')
                    };
                });
                return products;
            }
            return [];
        } catch (error) {
            console.error(`Error fetching ${file}:`, error);
            return [];
        }
    });
    
    const productArrays = await Promise.all(productPromises);
    allProducts = productArrays.flat();
    return allProducts;
}

document.addEventListener('DOMContentLoaded', async function() {
    // Load products from HTML pages
    await loadProductsFromPages();
    
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const searchParam = urlParams.get('search');
    
    if (categoryParam) {
        currentCategory = categoryParam;
        // Update active category link
        document.querySelectorAll('.category-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.category === categoryParam) {
                link.classList.add('active');
            }
        });
    }
    
    if (searchParam) {
        searchQuery = searchParam.toLowerCase();
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = searchParam;
        }
    }
    
    renderProducts();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            searchQuery = e.target.value.toLowerCase();
            renderProducts();
        });
    }
    
    // Sort functionality
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function(e) {
            currentSort = e.target.value;
            renderProducts();
        });
    }
    
    // Category links - filter on same page (prevent navigation)
    document.querySelectorAll('.category-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            currentCategory = this.dataset.category || 'all';
            
            // Update active state
            document.querySelectorAll('.category-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            renderProducts();
            
            // Update URL without page reload
            const newUrl = currentCategory === 'all' 
                ? 'shop.html' 
                : `shop.html?category=${currentCategory}`;
            window.history.pushState({category: currentCategory}, '', newUrl);
            
            // Scroll to top of products
            document.querySelector('.shop-main').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(e) {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category') || 'all';
        currentCategory = categoryParam;
        
        // Update active category link
        document.querySelectorAll('.category-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.category === categoryParam) {
                link.classList.add('active');
            }
        });
        
        renderProducts();
    });
});

function renderProducts() {
    let filteredProducts = [...allProducts];
    
    // Filter by category
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }
    
    // Filter by search query
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchQuery)
        );
    }
    
    // Sort products
    if (currentSort === 'price-low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'name') {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    // Update results count
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = `Showing all ${filteredProducts.length} results`;
    }
    
    // Render products
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #666;">No products found.</p>';
        return;
    }
    
    productsGrid.innerHTML = filteredProducts.map(product => {
        const hasSale = Math.random() > 0.7; // Random sale badge for demo
        const oldPrice = hasSale ? Math.round(product.price * 1.2) : null;
        
        return `
            <div class="shop-product-card" data-product-id="${product.id}">
                <div class="shop-product-image-wrapper">
                    ${hasSale ? '<span class="sale-badge">SALE!</span>' : ''}
                    <img src="${product.image}" alt="${product.name}" class="shop-product-image">
                </div>
                <div class="shop-product-info">
                    <h3 class="shop-product-name">${product.name}</h3>
                    <div class="shop-product-price">
                        ${oldPrice ? `<span class="shop-old-price">₹${oldPrice.toLocaleString('en-IN')}.00</span>` : ''}
                        <span class="shop-current-price">₹${product.price.toLocaleString('en-IN')}.00</span>
                    </div>
                    <button class="shop-add-to-cart-btn" onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.image}')">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}
