// Products management JavaScript
function initProducts() {
    loadProductsTable();
    setupProductSearch();
    setupProductForm();
}

function loadProductsTable() {
    const data = getData();
    const tableBody = document.getElementById('productsTable');
    
    tableBody.innerHTML = '';
    
    data.products.forEach(product => {
        const statusClass = product.status === 'active' ? 'active' : 'canceled';
        const statusText = product.status === 'active' ? 'Còn hàng' : 'Hết hàng';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.code}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.price.toLocaleString()}đ</td>
            <td>${product.stock}</td>
            <td><span class="status ${statusClass}">${statusText}</span></td>
            <td>
                <div class="action-buttons">
                    <div class="action-btn edit-btn" onclick="editProduct(${product.id})"><i class="fas fa-edit"></i></div>
                    <div class="action-btn delete-btn" onclick="deleteProduct(${product.id})"><i class="fas fa-trash"></i></div>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function setupProductSearch() {
    const searchInput = document.getElementById('productSearch');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const rows = document.querySelectorAll('#productsTable tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });
}

function setupProductForm() {
    const saveProductBtn = document.getElementById('saveProductBtn');
    
    if (saveProductBtn) {
        saveProductBtn.addEventListener('click', function() {
            const productName = document.getElementById('productName').value;
            const productCategory = document.getElementById('productCategory').value;
            const productPrice = document.getElementById('productPrice').value;
            const productStock = document.getElementById('productStock').value;
            const productDescription = document.getElementById('productDescription').value;
            
            if (!productName || !productCategory || !productPrice || !productStock) {
                alert('Vui lòng điền đầy đủ thông tin sản phẩm!');
                return;
            }
            
            const data = getData();
            const newProduct = {
                id: data.products.length > 0 ? Math.max(...data.products.map(p => p.id)) + 1 : 1,
                code: `P${String(data.products.length + 1).padStart(3, '0')}`,
                name: productName,
                category: productCategory,
                price: parseInt(productPrice),
                stock: parseInt(productStock),
                description: productDescription,
                status: 'active'
            };
            
            data.products.push(newProduct);
            saveData(data);
            
            // Close modal and refresh table
            document.getElementById('addProductModal').style.display = 'none';
            loadProductsTable();
            
            // Reset form
            document.getElementById('productName').value = '';
            document.getElementById('productCategory').value = '';
            document.getElementById('productPrice').value = '';
            document.getElementById('productStock').value = '';
            document.getElementById('productDescription').value = '';
            
            alert('Thêm sản phẩm thành công!');
        });
    }
}

function editProduct(id) {
    const data = getData();
    const product = data.products.find(p => p.id === id);
    
    if (product) {
        // Fill form with product data
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        document.getElementById('productDescription').value = product.description || '';
        
        // Change modal title and button
        document.querySelector('#addProductModal .modal-header h3').textContent = 'Chỉnh sửa sản phẩm';
        document.getElementById('saveProductBtn').textContent = 'Cập nhật sản phẩm';
        
        // Show modal
        document.getElementById('addProductModal').style.display = 'flex';
        
        // Update save button to handle edit
        const saveBtn = document.getElementById('saveProductBtn');
        saveBtn.onclick = function() {
            // Update product data
            product.name = document.getElementById('productName').value;
            product.category = document.getElementById('productCategory').value;
            product.price = parseInt(document.getElementById('productPrice').value);
            product.stock = parseInt(document.getElementById('productStock').value);
            product.description = document.getElementById('productDescription').value;
            
            saveData(data);
            loadProductsTable();
            document.getElementById('addProductModal').style.display = 'none';
            alert('Cập nhật sản phẩm thành công!');
            
            // Reset button functionality
            setupProductForm();
        };
    }
}

function deleteProduct(id) {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
        const data = getData();
        data.products = data.products.filter(p => p.id !== id);
        saveData(data);
        loadProductsTable();
        alert('Xóa sản phẩm thành công!');
    }
}