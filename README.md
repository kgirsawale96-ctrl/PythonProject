# Contact Book Project 📞

A simple and elegant contact management system built with Python, HTML, CSS, and JavaScript. This project demonstrates basic CRUD operations with a clean user interface and local data storage using JSON files.

## 🌟 Features

- **Add New Contacts**: Create new contacts with name, phone, email, and address
- **Edit Existing Contacts**: Update contact information with a user-friendly modal interface
- **Delete Contacts**: Remove contacts with confirmation dialog
- **View All Contacts**: Display all contacts in a clean table format
- **Search Functionality**: Search contacts by name or phone number in real-time
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Local Data Storage**: Uses JSON file for persistent data storage
- **No Database Required**: Simple file-based storage system

## 🛠️ Technology Stack

- **Backend**: Python (Standard Library)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Data Storage**: JSON file
- **Web Server**: Python's built-in HTTP server
- **No External Frameworks**: Pure implementation for educational purposes

## 📁 Project Structure

```
contact-book/
│
├── index.html          # Main HTML page with UI structure
├── style.css           # CSS styling for responsive design
├── script.js           # JavaScript for frontend interactivity
├── contacts.json       # Data storage file
├── main.py             # Python backend with CRUD operations
└── README.md           # Project documentation
```

## 🚀 How to Run the Project

### Prerequisites

- Python 3.6 or higher installed on your system
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Step-by-Step Instructions

1. **Download/Clone the Project**
   ```bash
   # If using git
   git clone <repository-url>
   cd contact-book
   
   # Or download and extract the ZIP file
   ```

2. **Navigate to the Project Directory**
   ```bash
   cd contact-book
   ```

3. **Run the Application**
   ```bash
   python main.py
   ```
   
   **Note**: On some systems, you might need to use:
   ```bash
   python3 main.py
   ```

4. **Open the Application**
   - The server will automatically open your default browser at `http://localhost:8000`
   - If the browser doesn't open automatically, manually navigate to `http://localhost:8000`

5. **Stop the Server**
   - Press `Ctrl+C` in the terminal to stop the server

## 📱 Usage Guide

### Adding a New Contact

1. Fill in the contact details in the "Add New Contact" form
2. **Required fields**: Name and Phone Number
3. **Optional fields**: Email and Address
4. Click the "➕ Add Contact" button

### Editing a Contact

1. Click the "✏️ Edit" button next to any contact
2. Modify the desired fields in the modal
3. Click "💾 Save Changes" to update

### Deleting a Contact

1. Click the "🗑️ Delete" button next to any contact
2. Confirm the deletion in the popup modal
3. Click "🗑️ Delete" to permanently remove

### Searching Contacts

1. Type in the search box to filter contacts
2. Search works for both name and phone number
3. Click "❌ Clear" to reset the search

## 🎨 UI Features

- **Modern Gradient Design**: Beautiful color gradients and shadows
- **Responsive Layout**: Adapts to different screen sizes
- **Interactive Elements**: Hover effects and smooth transitions
- **Modal Dialogs**: User-friendly edit and delete confirmations
- **Loading Indicators**: Visual feedback during operations
- **Success/Error Messages**: Clear feedback for user actions
- **Keyboard Shortcuts**: 
  - `Escape` to close modals
  - `Ctrl+K` (or `Cmd+K`) to focus search

## 📊 Data Structure

Each contact in `contacts.json` follows this structure:

```json
{
  "id": 1,
  "name": "John Doe",
  "phone": "(555) 123-4567",
  "email": "john.doe@email.com",
  "address": "123 Main St, New York, NY 10001"
}
```

## 🔧 Technical Implementation

### Backend (main.py)

- **ContactBook Class**: Handles all CRUD operations
- **HTTP Server**: Built-in Python HTTP server for web serving
- **RESTful API**: Simple API endpoints for frontend communication
- **File Operations**: JSON file reading and writing
- **Error Handling**: Comprehensive error handling and validation

### Frontend (script.js)

- **Async/Await**: Modern JavaScript for API calls
- **DOM Manipulation**: Dynamic content updates
- **Form Validation**: Client-side validation for user input
- **Event Handling**: Comprehensive event listeners
- **XSS Protection**: HTML escaping for security

### Styling (style.css)

- **CSS Grid & Flexbox**: Modern layout techniques
- **CSS Variables**: Consistent theming
- **Media Queries**: Responsive design breakpoints
- **Animations**: Smooth transitions and micro-interactions
- **Custom Properties**: Maintainable styling approach

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts` | Get all contacts |
| GET | `/api/contacts?search=query` | Search contacts |
| POST | `/api/contacts` | Add new contact |
| POST | `/api/contacts/{id}` | Update contact |
| DELETE | `/api/contacts/{id}` | Delete contact |

## 📸 Screenshots

*Add your own screenshots here when running the application*

1. **Main Interface**: Contact list with add form
2. **Add Contact**: Form for creating new contacts
3. **Edit Contact**: Modal for editing existing contacts
4. **Search Results**: Filtered contact list
5. **Mobile View**: Responsive design on mobile devices

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Error: `Address already in use`
   - Solution: Close other applications using port 8000 or modify the port in `main.py`

2. **Permission Denied**
   - Error: `Permission denied`
   - Solution: Run the application with appropriate permissions

3. **File Not Found**
   - Error: `File not found`
   - Solution: Ensure all files are in the same directory

4. **Browser Not Opening**
   - Solution: Manually navigate to `http://localhost:8000`

### Getting Help

- Check the console output for error messages
- Ensure Python is properly installed
- Verify all files are present in the directory
- Try refreshing the browser if the page doesn't load correctly

## 🎓 Learning Objectives

This project is designed to help students learn:

- **Python Web Development**: Building web servers without frameworks
- **CRUD Operations**: Create, Read, Update, Delete functionality
- **Frontend Development**: HTML, CSS, JavaScript integration
- **API Design**: RESTful API principles
- **Data Persistence**: File-based storage systems
- **Responsive Design**: Mobile-friendly web interfaces
- **Error Handling**: Robust error management
- **Security Basics**: XSS protection and input validation

## 🔄 Future Enhancements

Potential improvements for advanced versions:

- **Import/Export**: CSV import/export functionality
- **Contact Groups**: Categorize contacts into groups
- **Advanced Search**: Search by email or address
- **Data Validation**: Enhanced input validation
- **Backup System**: Automatic data backups
- **User Authentication**: Multiple user support
- **Contact Photos**: Profile picture support
- **Birthday Reminders**: Notification system

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Student Name**
- College/University Name
- Department of Computer Science
- Mini Project Submission

---

**Note**: This is a college mini project designed for educational purposes. The code is kept simple and beginner-friendly while demonstrating important web development concepts.
