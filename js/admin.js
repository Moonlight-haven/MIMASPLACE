// Admin functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is on login page
    if (window.location.pathname.endsWith('admin.html')) {
        const loginForm = document.getElementById('admin-login-form');
        
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                
                if (email === 'Miracleise001@gmail.com' && password === 'MIMASPLACE0001') {
                    // Store admin session
                    localStorage.setItem('adminLoggedIn', 'true');
                    
                    // Redirect to admin panel
                    window.location.href = 'admin-panel.html';
                } else {
                    alert('Invalid login credentials. Please try again.');
                }
            });
        }
    }
    
    // Check if user is on admin panel
    if (window.location.pathname.endsWith('admin-panel.html')) {
        // Check if admin is logged in
        if (localStorage.getItem('adminLoggedIn') !== 'true') {
            window.location.href = 'admin.html';
            return;
        }
        
        // Load existing products
        loadAdminProducts();
        
        // Handle product form submission
        const productForm = document.getElementById('product-form');
        if (productForm) {
            productForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('product-name').value;
                const price = document.getElementById('product-price').value;
                const description = document.getElementById('product-description').value;
                const category = document.getElementById('product-category').value;
                const image = document.getElementById('product-image').value;
                
                // Create new product object
                const newProduct = {
                    id: products.length + 1,
                    name,
                    price: `₦${price}`,
                    description,
                    category,
                    image: image || 'images/products/default.jpg'
                };
                
                // Add to products array
                products.push(newProduct);
                
                // Save to localStorage (in a real app, this would be a server API call)
                localStorage.setItem('storeProducts', JSON.stringify(products));
                
                // Reload products list
                loadAdminProducts();
                
                // Reset form
                productForm.reset();
                
                alert('Product added successfully!');
            });
        }
        
        // Logout functionality
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function() {
                localStorage.removeItem('adminLoggedIn');
                window.location.href = 'index.html';
            });
        }
    }
});

function loadAdminProducts() {
    const productsContainer = document.getElementById('admin-products');
    if (!productsContainer) return;
    
    // Clear container
    productsContainer.innerHTML = '';
    
    // Add products to container
    products.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-details">
                <h3>${product.name}</h3>
                <p>${product.price} | ${product.category}</p>
            </div>
            <div class="product-actions">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;
        productsContainer.appendChild(productItem);
    });
}