// frontend/app.js

// API communication and form handling

const apiBaseUrl = 'https://api.example.com';

// Function to handle API requests
async function apiRequest(endpoint, method = 'GET', data = null) {
    const response = await fetch(`${apiBaseUrl}/${endpoint}`, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        },
        body: data ? JSON.stringify(data) : null,
    });
    return response.json();
}

// Function to handle form submission
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent default form submission
    const formData = new FormData(event.target);
    const jsonData = Object.fromEntries(formData.entries());
    apiRequest('submit', 'POST', jsonData)
        .then(response => {
            console.log('Success:', response);
        })
        .catch(error => {
            console.error('Error:', error);
        });
}

// Adding event listener to form;
// Assuming there's a form with id 'myForm' in your HTML
const form = document.getElementById('myForm');
if (form) {
    form.addEventListener('submit', handleFormSubmit);
}