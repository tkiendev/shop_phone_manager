// Employees management JavaScript
function initEmployees() {
    loadEmployeesTable();
    setupEmployeeSearch();
    setupEmployeeForm();
}

function loadEmployeesTable() {
    const data = getData();
    const tableBody = document.getElementById('employeesTable');
    
    tableBody.innerHTML = '';
    
    data.employees.forEach(employee => {
        const statusClass = employee.status === 'active' ? 'active' : 'inactive';
        const statusText = employee.status === 'active' ? 'Đang làm việc' : 'Đã nghỉ việc';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.code}</td>
            <td>${employee.name}</td>
            <td>${employee.email}</td>
            <td>${employee.phone}</td>
            <td>${getPositionText(employee.position)}</td>
            <td><span class="status ${statusClass}">${statusText}</span></td>
            <td>
                <div class="action-buttons">
                    <div class="action-btn edit-btn" onclick="editEmployee(${employee.id})"><i class="fas fa-edit"></i></div>
                    <div class="action-btn delete-btn" onclick="deleteEmployee(${employee.id})"><i class="fas fa-trash"></i></div>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function getPositionText(position) {
    const positions = {
        'nhan_vien_ban_hang': 'Nhân viên bán hàng',
        'quan_ly_kho': 'Quản lý kho',
        'quan_ly_cua_hang': 'Quản lý cửa hàng',
        'ky_thuat_vien': 'Kỹ thuật viên'
    };
    return positions[position] || position;
}

function setupEmployeeSearch() {
    const searchInput = document.getElementById('employeeSearch');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const rows = document.querySelectorAll('#employeesTable tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });
}

function setupEmployeeForm() {
    const saveEmployeeBtn = document.getElementById('saveEmployeeBtn');
    
    if (saveEmployeeBtn) {
        saveEmployeeBtn.addEventListener('click', function() {
            const employeeName = document.getElementById('employeeName').value;
            const employeeEmail = document.getElementById('employeeEmail').value;
            const employeePhone = document.getElementById('employeePhone').value;
            const employeePosition = document.getElementById('employeePosition').value;
            const employeeAddress = document.getElementById('employeeAddress').value;
            
            if (!employeeName || !employeeEmail || !employeePhone || !employeePosition) {
                alert('Vui lòng điền đầy đủ thông tin nhân viên!');
                return;
            }
            
            const data = getData();
            const newEmployee = {
                id: data.employees.length > 0 ? Math.max(...data.employees.map(e => e.id)) + 1 : 1,
                code: `NV${String(data.employees.length + 1).padStart(3, '0')}`,
                name: employeeName,
                email: employeeEmail,
                phone: employeePhone,
                position: employeePosition,
                address: employeeAddress,
                status: 'active'
            };
            
            data.employees.push(newEmployee);
            saveData(data);
            
            // Close modal and refresh table
            document.getElementById('addEmployeeModal').style.display = 'none';
            loadEmployeesTable();
            
            // Reset form
            document.getElementById('employeeName').value = '';
            document.getElementById('employeeEmail').value = '';
            document.getElementById('employeePhone').value = '';
            document.getElementById('employeePosition').value = '';
            document.getElementById('employeeAddress').value = '';
            
            alert('Thêm nhân viên thành công!');
        });
    }
}

function editEmployee(id) {
    const data = getData();
    const employee = data.employees.find(e => e.id === id);
    
    if (employee) {
        // Fill form with employee data
        document.getElementById('employeeName').value = employee.name;
        document.getElementById('employeeEmail').value = employee.email;
        document.getElementById('employeePhone').value = employee.phone;
        document.getElementById('employeePosition').value = employee.position;
        document.getElementById('employeeAddress').value = employee.address || '';
        
        // Change modal title and button
        document.querySelector('#addEmployeeModal .modal-header h3').textContent = 'Chỉnh sửa nhân viên';
        document.getElementById('saveEmployeeBtn').textContent = 'Cập nhật nhân viên';
        
        // Show modal
        document.getElementById('addEmployeeModal').style.display = 'flex';
        
        // Update save button to handle edit
        const saveBtn = document.getElementById('saveEmployeeBtn');
        saveBtn.onclick = function() {
            // Update employee data
            employee.name = document.getElementById('employeeName').value;
            employee.email = document.getElementById('employeeEmail').value;
            employee.phone = document.getElementById('employeePhone').value;
            employee.position = document.getElementById('employeePosition').value;
            employee.address = document.getElementById('employeeAddress').value;
            
            saveData(data);
            loadEmployeesTable();
            document.getElementById('addEmployeeModal').style.display = 'none';
            alert('Cập nhật nhân viên thành công!');
            
            // Reset button functionality
            setupEmployeeForm();
        };
    }
}

function deleteEmployee(id) {
    if (confirm('Bạn có chắc chắn muốn xóa nhân viên này?')) {
        const data = getData();
        data.employees = data.employees.filter(e => e.id !== id);
        saveData(data);
        loadEmployeesTable();
        alert('Xóa nhân viên thành công!');
    }
}