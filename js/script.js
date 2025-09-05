// Products data (in a real application, this would come from a database)
const products = [
    {
        id: 1,
        name: "Elegant Evening Gown",
        price: "₦25,000",
        description: "A beautiful evening gown perfect for special occasions.",
        image: "images/products/gown1.jpg",
        category: "dresses"
    },
    {
        id: 2,
        name: "Casual Summer Dress",
        price: "₦15,000",
        description: "Light and comfortable dress for summer days.",
        image: "images/products/dress1.jpg",
        category: "dresses"
    },
    {
        id: 3,
        name: "Designer Handbag",
        price: "₦12,000",
        description: "Stylish handbag that complements any outfit.",
        image: "images/products/bag1.jpg",
        category: "accessories"
    },
    {
        id: 4,
        name: "Statement Necklace",
        price: "₦8,000",
        description: "Bold necklace that adds glamour to any look.",
        image: "images/products/necklace1.jpg",
        category: "accessories"
    },
    {
        id: 5,
        name: "Classic Blouse",
        price: "₦10,000",
        description: "Versatile blouse for both casual and formal settings.",
        image: "images/products/blouse1.jpg",
        category: "tops"
    },
    {
        id: 6,
        name: "Tailored Trousers",
        price: "₦14,000",
        description: "Well-fitted trousers for a polished look.",
        image: "images/products/trousers1.jpg",
        category: "bottoms"
    }
];

// Load featured products on homepage
document.addEventListener('DOMContentLoaded', function() {
    const featuredContainer = document.getElementById('featured-products');
    
    if (featuredContainer) {
        // Display first 4 products as featured
        const featuredProducts = products.slice(0, 4);
        
        featuredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">${product.price}</p>
                    <p class="product-description">${product.description}</p>
                    <a href="https://Wa.me/2348063881526?text=I'M FROM YOUR WEBSITE. I want to order: ${product.name} (Product ID: ${product.id})" class="btn order-btn" target="_blank">Order Now</a>
                </div>
            `;
            featuredContainer.appendChild(productCard);
        });
    }
    
    // Load all products on products page
    const allProductsContainer = document.getElementById('all-products');
    if (allProductsContainer) {
        loadProducts(products);
        
        // Filter products by category
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const category = this.getAttribute('data-filter');
                
                if (category === 'all') {
                    loadProducts(products);
                } else {
                    const filteredProducts = products.filter(product => product.category === category);
                    loadProducts(filteredProducts);
                }
            });
        });
    }
});

function loadProducts(productsArray) {
    const container = document.getElementById('all-products');
    if (!container) return;
    
    // Clear container
    container.innerHTML = '';
    
    // Add products to container
    productsArray.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <p class="product-description">${product.description}</p>
                <a href="https://Wa.me/2348063881526?text=I'M FROM YOUR WEBSITE. I want to order: ${product.name} (Product ID: ${product.id})" class="btn order-btn" target="_blank">Order Now</a>
            </div>
        `;
        container.appendChild(productCard);
    });
}