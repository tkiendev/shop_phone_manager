// Main application JavaScript
document.addEventListener('DOMContentLoaded', function () {

    // // Hiển thị thông tin user
    // if (currentUser) {
    //     const user = JSON.parse(currentUser);
    //     const userNameElement = document.querySelector('.user-name');
    //     const userRoleElement = document.querySelector('.user-role');
    //     const userAvatarElement = document.querySelector('.user-avatar');

    //     if (userNameElement) userNameElement.textContent = user.name;
    //     if (userRoleElement) userRoleElement.textContent = user.role;
    //     if (userAvatarElement) userAvatarElement.textContent = user.avatar;
    // }

    // Thêm sự kiện cho nút đăng xuất
    const logoutBtn = document.querySelector('.btn-primary');
    if (logoutBtn && logoutBtn.querySelector('.fa-sign-out-alt')) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();
            if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
                localStorage.removeItem('currentUser');
                window.location.href = 'login.html';
            }
        });
    }

    // Navigation between pages
    document.querySelectorAll('.sidebar-menu a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Remove active class from all links
            document.querySelectorAll('.sidebar-menu a').forEach(item => {
                item.classList.remove('active');
            });

            // Add active class to clicked link
            this.classList.add('active');

            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });

            // Show selected page
            const pageId = this.getAttribute('data-page');
            document.getElementById(pageId).classList.add('active');

            // Update page title
            document.querySelector('.header-left h1').textContent =
                this.querySelector('span').textContent + ' - Quản lý cửa hàng điện thoại';
        });
    });

    // Menu toggle for mobile
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');

    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            sidebar.classList.toggle('collapsed');
            mainContent.classList.toggle('expanded');
        });
    }

    // Modal functionality
    const addProductBtn = document.getElementById('addProductBtn');
    const addProductModal = document.getElementById('addProductModal');
    const addEmployeeBtn = document.getElementById('addEmployeeBtn');
    const addEmployeeModal = document.getElementById('addEmployeeModal');
    const closeModalBtns = document.querySelectorAll('.close-btn, .close-modal');

    if (addProductBtn) {
        addProductBtn.addEventListener('click', function () {
            addProductModal.style.display = 'flex';
        });
    }

    if (addEmployeeBtn) {
        addEmployeeBtn.addEventListener('click', function () {
            addEmployeeModal.style.display = 'flex';
        });
    }

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            addProductModal.style.display = 'none';
            addEmployeeModal.style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function (e) {
        if (e.target === addProductModal) {
            addProductModal.style.display = 'none';
        }
        if (e.target === addEmployeeModal) {
            addEmployeeModal.style.display = 'none';
        }
    });

    // Initialize all modules
    if (typeof initProducts === 'function') initProducts();
    if (typeof initOrders === 'function') initOrders();
    if (typeof initCustomers === 'function') initCustomers();
    if (typeof initEmployees === 'function') initEmployees();
    if (typeof initReports === 'function') initReports();
});