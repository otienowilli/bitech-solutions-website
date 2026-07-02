// Admin Panel JavaScript (WordPress-like Admin)

// Check if user is logged in
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('admin.html')) {
        checkAdminAuth();
        loadAdminData();
    }
});

// Check authentication
function checkAdminAuth() {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (isLoggedIn === 'true') {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'block';
    }
}

// Admin login
function adminLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Simple authentication (in production, use proper backend authentication)
    if (username === 'admin' && password === 'admin123') {
        localStorage.setItem('adminLoggedIn', 'true');
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'block';
        loadAdminData();
        showNotification('Welcome to Admin Dashboard!');
    } else {
        alert('Invalid credentials. Try: admin / admin123');
    }
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminLoggedIn');
        window.location.reload();
    }
}

// Load admin data
function loadAdminData() {
    // Load stats
    const quotes = JSON.parse(localStorage.getItem('quoteRequests') || '[]');
    const contacts = JSON.parse(localStorage.getItem('contactMessages') || '[]');

    document.getElementById('totalQuotes').textContent = quotes.length;
    document.getElementById('totalContacts').textContent = contacts.length;

    // Load activity log
    loadActivityLog();

    // Load quote requests
    loadQuoteRequests();

    // Load contact messages
    loadContactMessages();
}

// Show section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.style.display = 'none';
    });

    // Remove active class from all menu items
    document.querySelectorAll('.admin-menu li').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionName + 'Section').style.display = 'block';

    // Add active class to clicked menu item
    event.target.closest('li').classList.add('active');
}

// Activity log
function loadActivityLog() {
    const activityLog = document.getElementById('activityLog');
    const quotes = JSON.parse(localStorage.getItem('quoteRequests') || '[]');
    const contacts = JSON.parse(localStorage.getItem('contactMessages') || '[]');

    let activities = [];

    quotes.forEach(q => {
        activities.push({
            type: 'quote',
            text: `New quote request from ${q.firstName} ${q.lastName} (${q.companyName})`,
            time: q.timestamp || Date.now()
        });
    });

    contacts.forEach(c => {
        activities.push({
            type: 'contact',
            text: `New contact message from ${c.name}`,
            time: c.timestamp || Date.now()
        });
    });

    activities.sort((a, b) => b.time - a.time);
    activities = activities.slice(0, 10);

    if (activities.length === 0) {
        activityLog.innerHTML = '<p class="text-muted">No recent activity</p>';
    } else {
        activityLog.innerHTML = activities.map(a => `
            <div class="activity-item">
                <i class="fas fa-${a.type === 'quote' ? 'file-invoice' : 'envelope'}"></i>
                <div>
                    <p>${a.text}</p>
                    <span class="activity-time">${formatTimeAgo(a.time)}</span>
                </div>
            </div>
        `).join('');
    }
}

// Load quote requests
function loadQuoteRequests() {
    const quotesList = document.getElementById('quotesList');
    const quotes = JSON.parse(localStorage.getItem('quoteRequests') || '[]');

    if (quotes.length === 0) {
        quotesList.innerHTML = '<p class="text-muted">No quote requests yet</p>';
    } else {
        quotesList.innerHTML = quotes.map((q, index) => `
            <div class="content-item">
                <h4>${q.firstName} ${q.lastName} - ${q.companyName}</h4>
                <p><strong>Email:</strong> ${q.email} | <strong>Phone:</strong> ${q.phone}</p>
                <p><strong>Industry:</strong> ${q.industry || 'N/A'} | <strong>Company Size:</strong> ${q.companySize || 'N/A'}</p>
                <p><strong>Services:</strong> ${q.services.map(s => s.name).join(', ')}</p>
                <p><strong>Total Value:</strong> $${q.services.reduce((sum, s) => sum + s.price, 0).toLocaleString()}</p>
                ${q.additionalInfo ? `<p><strong>Additional Info:</strong> ${q.additionalInfo}</p>` : ''}
                <button class="btn btn-secondary" onclick="deleteQuote(${index})">Delete</button>
            </div>
        `).join('');
    }
}

// Load contact messages
function loadContactMessages() {


// Blog post management
function showAddPostForm() {
    document.getElementById('addPostForm').style.display = 'block';
}

function hideAddPostForm() {
    document.getElementById('addPostForm').style.display = 'none';
}

function savePost(event) {
    event.preventDefault();

    const title = document.getElementById('postTitle').value;
    const category = document.getElementById('postCategory').value;
    const content = document.getElementById('postContent').value;

    // In a real implementation, this would save to a database
    showNotification('Post published successfully!');
    hideAddPostForm();
    event.target.reset();
}

// Utility function
function formatTimeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
}

    const contactsList = document.getElementById('contactsList');
    const contacts = JSON.parse(localStorage.getItem('contactMessages') || '[]');

    if (contacts.length === 0) {
        contactsList.innerHTML = '<p class="text-muted">No contact messages yet</p>';
    } else {
        contactsList.innerHTML = contacts.map((c, index) => `
            <div class="content-item">
                <h4>${c.name}</h4>
                <p><strong>Email:</strong> ${c.email} | <strong>Phone:</strong> ${c.phone || 'N/A'}</p>
                <p><strong>Company:</strong> ${c.company || 'N/A'} | <strong>Service Interest:</strong> ${c.service || 'N/A'}</p>
                <p><strong>Message:</strong> ${c.message}</p>
                <button class="btn btn-secondary" onclick="deleteContact(${index})">Delete</button>
            </div>
        `).join('');
    }
}

// Delete quote
function deleteQuote(index) {
    if (confirm('Delete this quote request?')) {
        const quotes = JSON.parse(localStorage.getItem('quoteRequests') || '[]');
        quotes.splice(index, 1);
        localStorage.setItem('quoteRequests', JSON.stringify(quotes));
        loadQuoteRequests();
        loadAdminData();
    }
}

// Delete contact
function deleteContact(index) {
    if (confirm('Delete this contact message?')) {
        const contacts = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        contacts.splice(index, 1);
        localStorage.setItem('contactMessages', JSON.stringify(contacts));
        loadContactMessages();
        loadAdminData();
    }
}
