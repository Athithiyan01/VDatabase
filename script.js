// Database with 10 default users
let database = {
    users: [
        { id: 1, name: "John Doe", email: "john.doe@company.com", role: "Admin", department: "IT" },
        { id: 2, name: "Jane Smith", email: "jane.smith@company.com", role: "Manager", department: "Sales" },
        { id: 3, name: "Bob Johnson", email: "bob.johnson@company.com", role: "Developer", department: "Engineering" },
        { id: 4, name: "Alice Williams", email: "alice.williams@company.com", role: "Designer", department: "Design" },
        { id: 5, name: "Charlie Brown", email: "charlie.brown@company.com", role: "Developer", department: "Engineering" },
        { id: 6, name: "Diana Prince", email: "diana.prince@company.com", role: "HR Manager", department: "Human Resources" },
        { id: 7, name: "Ethan Hunt", email: "ethan.hunt@company.com", role: "Security", department: "IT" },
        { id: 8, name: "Fiona Green", email: "fiona.green@company.com", role: "Analyst", department: "Finance" },
        { id: 9, name: "George Miller", email: "george.miller@company.com", role: "User", department: "Marketing" },
        { id: 10, name: "Hannah White", email: "hannah.white@company.com", role: "Support", department: "Customer Service" }
    ],
    nextId: 11
};

let editingUserId = null;
let isSearchActive = false;
let searchResults = [];

// Simulate database connection
function connectToDatabase() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("✅ Connected to database");
            resolve(true);
        }, 300);
    });
}

// Fetch all users (READ operation)
async function fetchUsers() {
    const statusDiv = document.getElementById('status');
    
    statusDiv.innerHTML = '<div class="status info">🔄 Connecting to database...</div>';
    
    await connectToDatabase();
    
    setTimeout(() => {
        const users = database.users;
        displayUsers(users);
    }, 300);
}

// CREATE/UPDATE operation
document.getElementById('userForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const role = document.getElementById('role').value.trim();
    const department = document.getElementById('department').value.trim();
    
    if (editingUserId) {
        // UPDATE operation
        const userIndex = database.users.findIndex(u => u.id === editingUserId);
        if (userIndex !== -1) {
            database.users[userIndex] = {
                id: editingUserId,
                name,
                email,
                role,
                department
            };
            showStatus('✅ User updated successfully!', 'success');
            cancelEdit();
        }
    } else {
        // CREATE operation
        const newUser = {
            id: database.nextId++,
            name,
            email,
            role,
            department
        };
        
        database.users.push(newUser);
        showStatus('✅ User added successfully!', 'success');
    }
    
    document.getElementById('userForm').reset();
    fetchUsers();
});

// UPDATE operation - Load user data for editing
function editUser(id) {
    const user = database.users.find(u => u.id === id);
    if (user) {
        editingUserId = id;
        document.getElementById('name').value = user.name;
        document.getElementById('email').value = user.email;
        document.getElementById('role').value = user.role;
        document.getElementById('department').value = user.department;
        
        document.getElementById('formTitle').textContent = '✏️ Edit User';
        document.getElementById('submitBtn').textContent = 'Update User';
        document.getElementById('submitBtn').className = 'btn-warning';
        document.getElementById('cancelBtn').style.display = 'inline-block';
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function cancelEdit() {
    editingUserId = null;
    document.getElementById('userForm').reset();
    document.getElementById('formTitle').textContent = '➕ Add New User';
    document.getElementById('submitBtn').textContent = 'Add User';
    document.getElementById('submitBtn').className = 'btn-success';
    document.getElementById('cancelBtn').style.display = 'none';
}

// DELETE operation
function deleteUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        database.users = database.users.filter(u => u.id !== id);
        showStatus('✅ User deleted successfully!', 'success');
        fetchUsers();
    }
}

// Clear all users
function clearAllUsers() {
    if (confirm('Are you sure you want to clear all users from the database?')) {
        database.users = [];
        showStatus('🗑️ All users cleared from database', 'info');
        fetchUsers();
    }
}

// Show status message
function showStatus(message, type) {
    const statusDiv = document.getElementById('status');
    statusDiv.innerHTML = `<div class="status ${type}">${message}</div>`;
    setTimeout(() => {
        statusDiv.innerHTML = '';
    }, 3000);
}

// Search functionality
function searchUsers() {
    const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
    
    if (!searchTerm) {
        showStatus('⚠️ Please enter a search term', 'error');
        return;
    }
    
    const results = database.users.filter(user => {
        return user.name.toLowerCase().includes(searchTerm) ||
               user.email.toLowerCase().includes(searchTerm) ||
               user.role.toLowerCase().includes(searchTerm) ||
               user.department.toLowerCase().includes(searchTerm) ||
               user.id.toString().includes(searchTerm);
    });
    
    searchResults = results;
    isSearchActive = true;
    displayUsers(results, searchTerm);
}

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.trim();
    if (searchTerm === '') {
        clearSearch();
    }
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    isSearchActive = false;
    searchResults = [];
    fetchUsers();
}

function displayUsers(users, searchTerm = '') {
    const userListDiv = document.getElementById('userList');
    const statusDiv = document.getElementById('status');
    
    if (!users || users.length === 0) {
        if (searchTerm) {
            userListDiv.innerHTML = '<div class="no-users">No such users exist for "' + searchTerm + '"</div>';
            statusDiv.innerHTML = '<div class="status error">❌ No users found matching "' + searchTerm + '"</div>';
        } else {
            userListDiv.innerHTML = '<div class="no-users">No users available in the database</div>';
            statusDiv.innerHTML = '<div class="status info">ℹ️ Database is empty</div>';
        }
    } else {
        let html = `
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        users.forEach(user => {
            html += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td>${user.department}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-warning btn-small" onclick="editUser(${user.id})">Edit</button>
                            <button class="btn-danger btn-small" onclick="deleteUser(${user.id})">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
        });
        
        html += `
                    </tbody>
                </table>
            </div>
        `;
        
        userListDiv.innerHTML = html;
        
        if (searchTerm) {
            statusDiv.innerHTML = `<div class="status success">✅ Found ${users.length} user(s) matching "${searchTerm}"</div>`;
        } else {
            statusDiv.innerHTML = `<div class="status success">✅ Found ${users.length} user(s)</div>`;
        }
    }
}

// Auto-fetch users on page load
window.onload = function() {
    fetchUsers();
};