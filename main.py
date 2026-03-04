#!/usr/bin/env python3
"""
Contact Book Application
A simple contact management system using Python and JSON for data storage.
Author: Student
"""

import json
import os
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import webbrowser

class ContactBook:
    """Contact Book class to handle CRUD operations"""
    
    def __init__(self, filename='contacts.json'):
        self.filename = filename
        self.contacts = self.load_contacts()
    
    def load_contacts(self):
        """Load contacts from JSON file"""
        try:
            if os.path.exists(self.filename):
                with open(self.filename, 'r', encoding='utf-8') as file:
                    return json.load(file)
            else:
                # Create empty contacts file if it doesn't exist
                self.save_contacts([])
                return []
        except (json.JSONDecodeError, FileNotFoundError):
            return []
    
    def save_contacts(self, contacts=None):
        """Save contacts to JSON file"""
        if contacts is None:
            contacts = self.contacts
        
        try:
            with open(self.filename, 'w', encoding='utf-8') as file:
                json.dump(contacts, file, indent=2, ensure_ascii=False)
            return True
        except Exception as e:
            print(f"Error saving contacts: {e}")
            return False
    
    def add_contact(self, name, phone, email, address):
        """Add a new contact"""
        contact = {
            'id': len(self.contacts) + 1,
            'name': name.strip(),
            'phone': phone.strip(),
            'email': email.strip(),
            'address': address.strip()
        }
        self.contacts.append(contact)
        return self.save_contacts()
    
    def get_all_contacts(self):
        """Get all contacts"""
        return self.contacts
    
    def get_contact_by_id(self, contact_id):
        """Get a specific contact by ID"""
        for contact in self.contacts:
            if contact['id'] == contact_id:
                return contact
        return None
    
    def update_contact(self, contact_id, name, phone, email, address):
        """Update an existing contact"""
        for i, contact in enumerate(self.contacts):
            if contact['id'] == contact_id:
                self.contacts[i] = {
                    'id': contact_id,
                    'name': name.strip(),
                    'phone': phone.strip(),
                    'email': email.strip(),
                    'address': address.strip()
                }
                return self.save_contacts()
        return False
    
    def delete_contact(self, contact_id):
        """Delete a contact"""
        for i, contact in enumerate(self.contacts):
            if contact['id'] == contact_id:
                del self.contacts[i]
                return self.save_contacts()
        return False
    
    def search_contacts(self, query):
        """Search contacts by name or phone number"""
        query = query.lower().strip()
        if not query:
            return self.contacts
        
        results = []
        for contact in self.contacts:
            if (query in contact['name'].lower() or 
                query in contact['phone']):
                results.append(contact)
        return results


class ContactBookHandler(BaseHTTPRequestHandler):
    """HTTP Request Handler for the Contact Book web interface"""
    
    def __init__(self, *args, **kwargs):
        self.contact_book = ContactBook()
        super().__init__(*args, **kwargs)
    
    def do_GET(self):
        """Handle GET requests"""
        parsed_path = urlparse(self.path)
        path = parsed_path.path
        
        if path == '/':
            self.serve_file('index.html', 'text/html')
        elif path == '/style.css':
            self.serve_file('style.css', 'text/css')
        elif path == '/script.js':
            self.serve_file('script.js', 'application/javascript')
        elif path == '/api/contacts':
            self.handle_get_contacts(parsed_path)
        else:
            self.send_error(404, "File not found")
    
    def do_POST(self):
        """Handle POST requests"""
        parsed_path = urlparse(self.path)
        path = parsed_path.path
        
        if path == '/api/contacts':
            self.handle_add_contact()
        elif path.startswith('/api/contacts/'):
            contact_id = int(path.split('/')[-1])
            self.handle_update_contact(contact_id)
        else:
            self.send_error(404, "Endpoint not found")
    
    def do_DELETE(self):
        """Handle DELETE requests"""
        parsed_path = urlparse(self.path)
        path = parsed_path.path
        
        if path.startswith('/api/contacts/'):
            contact_id = int(path.split('/')[-1])
            self.handle_delete_contact(contact_id)
        else:
            self.send_error(404, "Endpoint not found")
    
    def serve_file(self, filename, content_type):
        """Serve static files"""
        try:
            with open(filename, 'r', encoding='utf-8') as file:
                content = file.read()
            
            self.send_response(200)
            self.send_header('Content-type', content_type)
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
            self.end_headers()
            self.wfile.write(content.encode('utf-8'))
        except FileNotFoundError:
            self.send_error(404, f"File {filename} not found")
    
    def handle_get_contacts(self, parsed_path):
        """Handle GET request for contacts"""
        query_params = parse_qs(parsed_path.query)
        search_query = query_params.get('search', [''])[0]
        
        if search_query:
            contacts = self.contact_book.search_contacts(search_query)
        else:
            contacts = self.contact_book.get_all_contacts()
        
        response = json.dumps(contacts)
        
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(response.encode('utf-8'))
    
    def handle_add_contact(self):
        """Handle POST request to add contact"""
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length)
        
        try:
            data = json.loads(post_data.decode('utf-8'))
            
            success = self.contact_book.add_contact(
                data['name'],
                data['phone'],
                data['email'],
                data['address']
            )
            
            if success:
                response = {'success': True, 'message': 'Contact added successfully'}
                status_code = 201
            else:
                response = {'success': False, 'message': 'Failed to add contact'}
                status_code = 500
        except (json.JSONDecodeError, KeyError):
            response = {'success': False, 'message': 'Invalid data format'}
            status_code = 400
        
        self.send_json_response(response, status_code)
    
    def handle_update_contact(self, contact_id):
        """Handle POST request to update contact"""
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length)
        
        try:
            data = json.loads(post_data.decode('utf-8'))
            
            success = self.contact_book.update_contact(
                contact_id,
                data['name'],
                data['phone'],
                data['email'],
                data['address']
            )
            
            if success:
                response = {'success': True, 'message': 'Contact updated successfully'}
                status_code = 200
            else:
                response = {'success': False, 'message': 'Contact not found'}
                status_code = 404
        except (json.JSONDecodeError, KeyError):
            response = {'success': False, 'message': 'Invalid data format'}
            status_code = 400
        
        self.send_json_response(response, status_code)
    
    def handle_delete_contact(self, contact_id):
        """Handle DELETE request to delete contact"""
        success = self.contact_book.delete_contact(contact_id)
        
        if success:
            response = {'success': True, 'message': 'Contact deleted successfully'}
            status_code = 200
        else:
            response = {'success': False, 'message': 'Contact not found'}
            status_code = 404
        
        self.send_json_response(response, status_code)
    
    def send_json_response(self, data, status_code=200):
        """Send JSON response"""
        response = json.dumps(data)
        
        self.send_response(status_code)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(response.encode('utf-8'))
    
    def do_OPTIONS(self):
        """Handle OPTIONS requests for CORS"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()


def main():
    """Main function to run the Contact Book application"""
    print("📞 Contact Book Application")
    print("=" * 40)
    
    # Initialize contact book and create contacts.json if it doesn't exist
    contact_book = ContactBook()
    
    # Start the web server
    server_address = ('', 8000)
    httpd = HTTPServer(server_address, ContactBookHandler)
    
    print(f"🌐 Server running at: http://localhost:8000")
    print("📝 Press Ctrl+C to stop the server")
    print("🚀 Opening browser in 3 seconds...")
    
    # Open browser automatically
    import threading
    import time
    
    def open_browser():
        time.sleep(3)
        webbrowser.open('http://localhost:8000')
    
    browser_thread = threading.Thread(target=open_browser)
    browser_thread.daemon = True
    browser_thread.start()
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 Server stopped. Goodbye!")
        httpd.server_close()


if __name__ == "__main__":
    main()
