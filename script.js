// Contact Book JavaScript
// Frontend functionality for the contact management application

// Global variables
let contacts = [];
let currentSearchQuery = '';
let deleteContactId = null;

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadContacts();
    
    // Set up event listeners
    document.getElementById('addContactForm').addEventListener('submit', handleAddContact);
    document.getElementById('editContactForm').addEventListener('submit', handleEditContact);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchContacts();
        }
    });
});

// Load all contacts from the server
async function loadContacts() {
    showLoading(true);
    try {
        const response = await fetch('/api/contacts');
        if (response.ok) {
            contacts = await response.json();
            displayContacts(contacts);
        } else {
            showMessage('Failed to load contacts', 'error');
        }
    } catch (error) {
        console.error('Error loading contacts:', error);
        showMessage('Error loading contacts. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
}

// Display contacts in the table
function displayContacts(contactsToDisplay) {
    const tableBody = document.getElementById('contactsTableBody');
    const noContactsMessage = document.getElementById('noContactsMessage');
    
    if (contactsToDisplay.length === 0) {
        tableBody.innerHTML = '';
        noContactsMessage.style.display = 'block';
        return;
    }
    
    noContactsMessage.style.display = 'none';
    
    tableBody.innerHTML = contactsToDisplay.map(contact => `
        <tr>
            <td>${contact.id}</td>
            <td>${escapeHtml(contact.name)}</td>
            <td>${escapeHtml(contact.phone)}</td>
            <td>${escapeHtml(contact.email || '-')}</td>
            <td>${escapeHtml(contact.address || '-')}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit-btn" onclick="openEditModal(${contact.id})">
                        ✏️ Edit
                    </button>
                    <button class="action-btn delete-btn" onclick="openDeleteModal(${contact.id}, '${escapeHtml(contact.name)}')">
                        🗑️ Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Handle adding a new contact
async function handleAddContact(event) {
    event.preventDefault();
    
    const name = document.getElementById('addName').value.trim();
    const phone = document.getElementById('addPhone').value.trim();
    const email = document.getElementById('addEmail').value.trim();
    const address = document.getElementById('addAddress').value.trim();
    
    if (!name || !phone) {
        showMessage('Name and phone number are required', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        const response = await fetch('/api/contacts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                phone: phone,
                email: email,
                address: address
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('Contact added successfully!', 'success');
            document.getElementById('addContactForm').reset();
            await loadContacts();
        } else {
            showMessage(result.message || 'Failed to add contact', 'error');
        }
    } catch (error) {
        console.error('Error adding contact:', error);
        showMessage('Error adding contact. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
}

// Open edit modal with contact data
async function openEditModal(contactId) {
    const contact = contacts.find(c => c.id === contactId);
    
    if (!contact) {
        showMessage('Contact not found', 'error');
        return;
    }
    
    document.getElementById('editContactId').value = contact.id;
    document.getElementById('editName').value = contact.name;
    document.getElementById('editPhone').value = contact.phone;
    document.getElementById('editEmail').value = contact.email || '';
    document.getElementById('editAddress').value = contact.address || '';
    
    document.getElementById('editModal').style.display = 'block';
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

// Handle editing a contact
async function handleEditContact(event) {
    event.preventDefault();
    
    const contactId = parseInt(document.getElementById('editContactId').value);
    const name = document.getElementById('editName').value.trim();
    const phone = document.getElementById('editPhone').value.trim();
    const email = document.getElementById('editEmail').value.trim();
    const address = document.getElementById('editAddress').value.trim();
    
    if (!name || !phone) {
        showMessage('Name and phone number are required', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        const response = await fetch(`/api/contacts/${contactId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                phone: phone,
                email: email,
                address: address
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('Contact updated successfully!', 'success');
            closeEditModal();
            await loadContacts();
        } else {
            showMessage(result.message || 'Failed to update contact', 'error');
        }
    } catch (error) {
        console.error('Error updating contact:', error);
        showMessage('Error updating contact. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
}

// Open delete confirmation modal
function openDeleteModal(contactId, contactName) {
    deleteContactId = contactId;
    document.getElementById('deleteContactName').textContent = contactName;
    document.getElementById('deleteModal').style.display = 'block';
}

// Close delete modal
function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
    deleteContactId = null;
}

// Confirm and delete contact
async function confirmDelete() {
    if (!deleteContactId) {
        return;
    }
    
    showLoading(true);
    
    try {
        const response = await fetch(`/api/contacts/${deleteContactId}`, {
            method: 'DELETE'
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('Contact deleted successfully!', 'success');
            closeDeleteModal();
            await loadContacts();
        } else {
            showMessage(result.message || 'Failed to delete contact', 'error');
        }
    } catch (error) {
        console.error('Error deleting contact:', error);
        showMessage('Error deleting contact. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
}

// Search contacts
async function searchContacts() {
    const searchQuery = document.getElementById('searchInput').value.trim();
    currentSearchQuery = searchQuery;
    
    showLoading(true);
    
    try {
        const url = searchQuery ? `/api/contacts?search=${encodeURIComponent(searchQuery)}` : '/api/contacts';
        const response = await fetch(url);
        
        if (response.ok) {
            const filteredContacts = await response.json();
            displayContacts(filteredContacts);
            
            if (filteredContacts.length === 0) {
                showMessage('No contacts found matching your search', 'error');
            }
        } else {
            showMessage('Failed to search contacts', 'error');
        }
    } catch (error) {
        console.error('Error searching contacts:', error);
        showMessage('Error searching contacts. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
}

// Clear search and show all contacts
function clearSearch() {
    document.getElementById('searchInput').value = '';
    currentSearchQuery = '';
    displayContacts(contacts);
}

// Show/hide loading spinner
function showLoading(show) {
    const loadingSpinner = document.getElementById('loadingSpinner');
    loadingSpinner.style.display = show ? 'block' : 'none';
}

// Show success or error message
function showMessage(message, type) {
    const messageContainer = document.getElementById('messageContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    messageDiv.textContent = message;
    
    messageContainer.appendChild(messageDiv);
    
    // Auto-remove message after 3 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 3000);
}

// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

// Close modals when clicking outside
window.onclick = function(event) {
    const editModal = document.getElementById('editModal');
    const deleteModal = document.getElementById('deleteModal');
    
    if (event.target === editModal) {
        closeEditModal();
    }
    
    if (event.target === deleteModal) {
        closeDeleteModal();
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Escape key to close modals
    if (event.key === 'Escape') {
        closeEditModal();
        closeDeleteModal();
    }
    
    // Ctrl+K or Cmd+K to focus search
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        document.getElementById('searchInput').focus();
    }
});

// Form validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Add real-time validation
document.getElementById('addEmail').addEventListener('blur', function() {
    const email = this.value.trim();
    if (email && !validateEmail(email)) {
        this.setCustomValidity('Please enter a valid email address');
    } else {
        this.setCustomValidity('');
    }
});

document.getElementById('addPhone').addEventListener('blur', function() {
    const phone = this.value.trim();
    if (phone && !validatePhone(phone)) {
        this.setCustomValidity('Please enter a valid phone number (at least 10 digits)');
    } else {
        this.setCustomValidity('');
    }
});

document.getElementById('editEmail').addEventListener('blur', function() {
    const email = this.value.trim();
    if (email && !validateEmail(email)) {
        this.setCustomValidity('Please enter a valid email address');
    } else {
        this.setCustomValidity('');
    }
});

document.getElementById('editPhone').addEventListener('blur', function() {
    const phone = this.value.trim();
    if (phone && !validatePhone(phone)) {
        this.setCustomValidity('Please enter a valid phone number (at least 10 digits)');
    } else {
        this.setCustomValidity('');
    }
});

// Auto-format phone number
function formatPhoneNumber(input) {
    let phoneNumber = input.value.replace(/\D/g, '');
    
    if (phoneNumber.length > 0) {
        if (phoneNumber.length <= 3) {
            phoneNumber = `(${phoneNumber}`;
        } else if (phoneNumber.length <= 6) {
            phoneNumber = `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
        } else {
            phoneNumber = `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
        }
    }
    
    input.value = phoneNumber;
}

// Add phone number formatting
document.getElementById('addPhone').addEventListener('input', function() {
    formatPhoneNumber(this);
});

document.getElementById('editPhone').addEventListener('input', function() {
    formatPhoneNumber(this);
});
