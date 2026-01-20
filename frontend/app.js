/*
 * ============================================================================
 * TODO APP - FRONTEND JAVASCRIPT
 * ============================================================================
 * 
 * This file contains all the JavaScript logic for the Todo application.
 * It handles API communication, user interactions, and UI updates.
 * 
 * LEARNING OBJECTIVES:
 * - Understanding async/await for handling asynchronous operations
 * - Making HTTP requests with the Fetch API
 * - Error handling in JavaScript
 * - DOM manipulation and event handling
 * - State management in vanilla JavaScript
 * 
 * ============================================================================
 */

// ============================================================================
// CONFIGURATION & STATE
// ============================================================================

/**
 * API_BASE_URL: The base URL for our backend API
 * 
 * This is where our Flask backend is running. All API requests will be
 * prefixed with this URL. For example:
 * - GET http://localhost:5000/api/todos
 * - POST http://localhost:5000/api/todos
 */
const API_BASE_URL = 'http://localhost:5000/api';

/**
 * STATE MANAGEMENT
 * 
 * In JavaScript, we need to keep track of our application's data.
 * This is called "state management". Here we store:
 * 
 * - todos: An array of all todo objects from the backend
 * - currentFilter: Which filter is active ('all', 'active', or 'completed')
 * 
 * Why use state?
 * - Single source of truth for our data
 * - Easy to update the UI when data changes
 * - Prevents unnecessary API calls
 */
let todos = [];
let currentFilter = 'all';

/**
 * DOM ELEMENT REFERENCES
 * 
 * We store references to HTML elements we'll need to interact with.
 * This is more efficient than searching for them every time we need them.
 * 
 * document.getElementById() finds an element by its 'id' attribute.
 * document.querySelectorAll() finds all elements matching a CSS selector.
 */
const todoTitle = document.getElementById('todoTitle');
const todoDescription = document.getElementById('todoDescription');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const loadingState = document.getElementById('loadingState');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');
const filterBtns = document.querySelectorAll('.filter-btn');

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * APPLICATION INITIALIZATION
 * 
 * DOMContentLoaded event fires when the HTML document has been completely
 * loaded and parsed, without waiting for stylesheets, images, etc.
 * 
 * This is the perfect time to:
 * 1. Load initial data from the backend
 * 2. Set up event listeners for user interactions
 * 
 * Why wait for DOMContentLoaded?
 * - Ensures all HTML elements exist before we try to access them
 * - Prevents errors from trying to manipulate elements that don't exist yet
 */
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();              // Fetch todos from the backend
    setupEventListeners();    // Set up button clicks, key presses, etc.
});

// ============================================================================
// EVENT LISTENERS
// ============================================================================

/**
 * SETUP EVENT LISTENERS
 * 
 * Event listeners "listen" for user actions (clicks, key presses, etc.)
 * and execute code when those actions occur.
 * 
 * This function sets up all the interactive elements in our app:
 * - Add button click
 * - Enter key press in title input
 * - Filter button clicks
 */
function setupEventListeners() {
    // Listen for clicks on the "Add Todo" button
    addBtn.addEventListener('click', addTodo);
    
    /**
     * ENTER KEY SHORTCUT
     * 
     * Allow users to press Enter in the title field to add a todo.
     * This is a common UX pattern that makes the app feel more responsive.
     * 
     * 'keypress' event fires when a key is pressed
     * e.key === 'Enter' checks if the Enter key was pressed
     */
    todoTitle.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    /**
     * FILTER BUTTON LISTENERS
     * 
     * forEach() loops through each filter button and adds a click listener.
     * When clicked:
     * 1. Update currentFilter to the button's data-filter attribute
     * 2. Remove 'active' class from all buttons
     * 3. Add 'active' class to the clicked button
     * 4. Re-render the todo list with the new filter
     * 
     * dataset.filter accesses the data-filter HTML attribute
     */
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTodos();
        });
    });
}

// ============================================================================
// API COMMUNICATION
// ============================================================================

/**
 * GENERIC API REQUEST FUNCTION
 * 
 * This is a reusable function for making HTTP requests to our backend.
 * It handles common tasks like:
 * - Setting headers
 * - Parsing JSON responses
 * - Error handling
 * 
 * WHY ASYNC/AWAIT?
 * ----------------
 * API calls take time (network latency). We use async/await to:
 * 1. Make non-blocking requests (app stays responsive)
 * 2. Write asynchronous code that looks synchronous (easier to read)
 * 3. Handle errors with try/catch blocks
 * 
 * HOW ASYNC/AWAIT WORKS:
 * ----------------------
 * - 'async' keyword: Marks a function as asynchronous
 * - 'await' keyword: Pauses execution until a Promise resolves
 * - Promises: Represent future values (like API responses)
 * 
 * @param {string} endpoint - The API endpoint (e.g., '/todos')
 * @param {object} options - Fetch options (method, body, headers, etc.)
 * @returns {Promise<object>} - The parsed JSON response
 */
async function apiRequest(endpoint, options = {}) {
    try {
        /**
         * FETCH API
         * 
         * fetch() is the modern way to make HTTP requests in JavaScript.
         * It returns a Promise that resolves to the Response object.
         * 
         * We 'await' it because network requests take time.
         * Without 'await', we'd get a Promise instead of the actual response.
         */
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                // Tell the server we're sending JSON data
                'Content-Type': 'application/json',
                // Spread operator (...) merges any additional headers
                ...options.headers
            },
            // Spread operator merges all other options (method, body, etc.)
            ...options
        });
        
        /**
         * PARSE JSON RESPONSE
         * 
         * response.json() parses the response body as JSON.
         * It also returns a Promise, so we 'await' it.
         * 
         * Why separate steps?
         * - First await gets the response (headers, status code)
         * - Second await gets the body content
         */
        const data = await response.json();
        
        /**
         * ERROR HANDLING
         * 
         * response.ok is false if status code is 400-599 (error)
         * We throw an error to jump to the catch block.
         * 
         * Why throw?
         * - Fetch doesn't automatically throw on HTTP errors
         * - We want to handle all errors in one place (catch block)
         */
        if (!response.ok) {
            throw new Error(data.error || 'An error occurred');
        }
        
        // Success! Return the data to the caller
        return data;
        
    } catch (error) {
        /**
         * CATCH BLOCK
         * 
         * Catches any errors that occurred in the try block:
         * - Network errors (server down, no internet)
         * - HTTP errors (404, 500, etc.)
         * - JSON parsing errors
         * 
         * We log the error and show it to the user.
         */
        console.error('API Error:', error);
        showError(error.message || 'Failed to connect to server. Make sure the backend is running on http://localhost:5000');
        
        // Re-throw so the calling function knows an error occurred
        throw error;
    }
}

/**
 * LOAD TODOS FROM BACKEND
 * 
 * Fetches all todos from the API and updates the UI.
 * This is called when the app first loads and after any changes.
 * 
 * ASYNC FLOW:
 * 1. Show loading spinner
 * 2. Make API request (await until complete)
 * 3. Update local state with response data
 * 4. Re-render the UI
 * 5. Hide loading spinner (even if error occurs)
 */
async function loadTodos() {
    showLoading(true);
    
    try {
        // GET request to /api/todos
        const response = await apiRequest('/todos');
        
        // Update our local state with the todos from the backend
        // response.data contains the array of todos
        todos = response.data || [];
        
        // Update the UI to show the todos
        renderTodos();
        updateStats();
        
    } catch (error) {
        // Error already handled in apiRequest, just log it
        console.error('Failed to load todos:', error);
        
    } finally {
        /**
         * FINALLY BLOCK
         * 
         * Runs whether try succeeds or catch catches an error.
         * Perfect for cleanup tasks like hiding loading spinners.
         * 
         * Why finally?
         * - Ensures loading spinner is hidden in all cases
         * - Prevents UI from getting stuck in loading state
         */
        showLoading(false);
    }
}

/**
 * ADD NEW TODO
 * 
 * Creates a new todo by sending a POST request to the backend.
 * 
 * VALIDATION:
 * - Checks if title is not empty
 * - Trims whitespace from inputs
 * 
 * ON SUCCESS:
 * - Adds new todo to the beginning of the list (unshift)
 * - Clears input fields
 * - Updates UI
 */
async function addTodo() {
    // Get values from input fields and remove leading/trailing whitespace
    const title = todoTitle.value.trim();
    const description = todoDescription.value.trim();
    
    // Validation: Title is required
    if (!title) {
        showError('Please enter a todo title');
        todoTitle.focus();  // Put cursor back in title field
        return;  // Exit function early
    }
    
    try {
        /**
         * POST REQUEST
         * 
         * Sends new todo data to the backend.
         * 
         * method: 'POST' - Creates a new resource
         * body: JSON.stringify() - Converts JavaScript object to JSON string
         * 
         * Why stringify?
         * - HTTP can only send text, not JavaScript objects
         * - JSON is a text format that represents objects
         */
        const response = await apiRequest('/todos', {
            method: 'POST',
            body: JSON.stringify({
                title,
                description: description || null,  // null if empty
                completed: false  // New todos start incomplete
            })
        });
        
        /**
         * UPDATE LOCAL STATE
         * 
         * unshift() adds the new todo to the beginning of the array.
         * This makes new todos appear at the top of the list.
         * 
         * Why update local state?
         * - Faster than reloading all todos from the backend
         * - Provides instant feedback to the user
         */
        todos.unshift(response.data);
        
        // Clear input fields for next todo
        todoTitle.value = '';
        todoDescription.value = '';
        todoTitle.focus();  // Ready for next input
        
        // Update the UI
        renderTodos();
        updateStats();
        
    } catch (error) {
        // Error already shown to user in apiRequest
        console.error('Failed to add todo:', error);
    }
}

/**
 * TOGGLE TODO COMPLETION STATUS
 * 
 * Marks a todo as complete or incomplete by sending a PUT request.
 * 
 * PUT vs POST:
 * - POST creates new resources
 * - PUT updates existing resources
 * 
 * @param {number} id - The ID of the todo to toggle
 */
async function toggleTodo(id) {
    // Find the todo in our local state
    const todo = todos.find(t => t.id === id);
    if (!todo) return;  // Exit if not found
    
    try {
        /**
         * PUT REQUEST
         * 
         * Updates the todo's completed status on the backend.
         * We send the opposite of the current status (!todo.completed).
         * 
         * Why send to backend?
         * - Persist changes to the database
         * - Keep backend and frontend in sync
         */
        const response = await apiRequest(`/todos/${id}`, {
            method: 'PUT',
            body: JSON.stringify({
                completed: !todo.completed  // Toggle: true → false, false → true
            })
        });
        
        /**
         * UPDATE LOCAL STATE
         * 
         * findIndex() finds the position of the todo in the array.
         * We replace the old todo with the updated one from the backend.
         * 
         * Why replace?
         * - Backend might have updated other fields (like updated_at)
         * - Ensures frontend matches backend exactly
         */
        const index = todos.findIndex(t => t.id === id);
        todos[index] = response.data;
        
        // Update the UI
        renderTodos();
        updateStats();
        
    } catch (error) {
        console.error('Failed to toggle todo:', error);
    }
}

/**
 * DELETE TODO
 * 
 * Removes a todo by sending a DELETE request to the backend.
 * 
 * CONFIRMATION:
 * - Shows a confirmation dialog before deleting
 * - Prevents accidental deletions
 * 
 * @param {number} id - The ID of the todo to delete
 */
async function deleteTodo(id) {
    // Confirm with user before deleting
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;  // User cancelled, exit function
    }
    
    try {
        /**
         * DELETE REQUEST
         * 
         * Tells the backend to remove this todo from the database.
         * No body needed - the ID in the URL is enough.
         */
        await apiRequest(`/todos/${id}`, {
            method: 'DELETE'
        });
        
        /**
         * UPDATE LOCAL STATE
         * 
         * filter() creates a new array without the deleted todo.
         * It keeps all todos where id !== the deleted id.
         * 
         * Example:
         * [1, 2, 3].filter(n => n !== 2) → [1, 3]
         */
        todos = todos.filter(t => t.id !== id);
        
        // Update the UI
        renderTodos();
        updateStats();
        
    } catch (error) {
        console.error('Failed to delete todo:', error);
    }
}

// ============================================================================
// UI RENDERING
// ============================================================================

/**
 * RENDER TODOS TO THE DOM
 * 
 * This function updates the HTML to display the current todos.
 * It's called whenever the todo list changes or the filter changes.
 * 
 * PROCESS:
 * 1. Get filtered todos based on current filter
 * 2. Show empty state if no todos
 * 3. Generate HTML for each todo
 * 4. Attach event listeners to interactive elements
 */
function renderTodos() {
    // Get todos that match the current filter
    const filteredTodos = getFilteredTodos();
    
    /**
     * EMPTY STATE
     * 
     * If no todos match the filter, show a friendly message.
     * This is better UX than showing a blank screen.
     */
    if (filteredTodos.length === 0) {
        todoList.style.display = 'none';
        emptyState.style.display = 'block';
        return;  // Exit early
    }
    
    // Show todo list, hide empty state
    todoList.style.display = 'flex';
    emptyState.style.display = 'none';
    
    /**
     * GENERATE HTML
     * 
     * map() transforms each todo into HTML string
     * join('') combines all HTML strings into one
     * innerHTML replaces the list's content with new HTML
     * 
     * Why map?
     * - Transforms array of todos → array of HTML strings
     * - Functional programming style (no loops)
     * - Returns new array without modifying original
     */
    todoList.innerHTML = filteredTodos.map(todo => createTodoElement(todo)).join('');
    
    /**
     * ATTACH EVENT LISTENERS
     * 
     * When we set innerHTML, we create new DOM elements.
     * These new elements don't have event listeners yet.
     * We need to attach them after the HTML is created.
     * 
     * Why forEach?
     * - Need to attach listeners to each todo's buttons
     * - Can't attach before elements exist in the DOM
     */
    filteredTodos.forEach(todo => {
        const checkbox = document.getElementById(`checkbox-${todo.id}`);
        const deleteBtn = document.getElementById(`delete-${todo.id}`);
        
        if (checkbox) {
            // Listen for checkbox changes (checked/unchecked)
            checkbox.addEventListener('change', () => toggleTodo(todo.id));
        }
        
        if (deleteBtn) {
            // Listen for delete button clicks
            deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
        }
    });
}

/**
 * CREATE HTML FOR A SINGLE TODO
 * 
 * Generates the HTML string for one todo item.
 * Uses template literals (backticks) for multi-line strings.
 * 
 * TEMPLATE LITERALS:
 * - Use ${} to embed JavaScript expressions
 * - Preserve whitespace and line breaks
 * - Easier to read than string concatenation
 * 
 * @param {object} todo - The todo object from the backend
 * @returns {string} - HTML string for the todo
 */
function createTodoElement(todo) {
    /**
     * FORMAT DATES
     * 
     * Convert ISO date string to human-readable format.
     * 
     * toLocaleDateString() - Formats date (e.g., "Jan 20, 2026")
     * toLocaleTimeString() - Formats time (e.g., "3:30 PM")
     */
    const createdDate = new Date(todo.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
    
    const createdTime = new Date(todo.created_at).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
    
    /**
     * TEMPLATE LITERAL WITH CONDITIONAL RENDERING
     * 
     * ${condition ? 'value-if-true' : 'value-if-false'} - Ternary operator
     * ${value ? `<div>${value}</div>` : ''} - Only show if value exists
     * 
     * escapeHtml() prevents XSS attacks by escaping HTML characters
     */
    return `
        <div class="todo-item ${todo.completed ? 'completed' : ''}">
            <div class="todo-header">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    id="checkbox-${todo.id}"
                    ${todo.completed ? 'checked' : ''}
                >
                <div class="todo-content">
                    <div class="todo-title">${escapeHtml(todo.title)}</div>
                    ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
                    <div class="todo-meta">
                        <div class="todo-date">
                            <span>📅</span>
                            <span>${createdDate} at ${createdTime}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="todo-actions">
                <button class="btn btn-danger btn-small" id="delete-${todo.id}">
                    🗑️ Delete
                </button>
            </div>
        </div>
    `;
}

/**
 * GET FILTERED TODOS
 * 
 * Returns todos that match the current filter.
 * 
 * FILTER LOGIC:
 * - 'all': Return all todos
 * - 'active': Return only incomplete todos (!completed)
 * - 'completed': Return only complete todos (completed)
 * 
 * filter() creates a new array with elements that pass the test.
 * 
 * @returns {Array} - Filtered array of todos
 */
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            // Keep todos where completed is false
            return todos.filter(t => !t.completed);
        case 'completed':
            // Keep todos where completed is true
            return todos.filter(t => t.completed);
        default:
            // Return all todos
            return todos;
    }
}

/**
 * UPDATE STATISTICS
 * 
 * Calculates and displays todo counts.
 * 
 * CALCULATIONS:
 * - Total: Length of todos array
 * - Active: Count of incomplete todos
 * - Completed: Count of complete todos
 * 
 * filter().length counts elements that match the condition.
 */
function updateStats() {
    const total = todos.length;
    const active = todos.filter(t => !t.completed).length;
    const completed = todos.filter(t => t.completed).length;
    
    // Update the text content of the stat elements
    totalCount.textContent = total;
    activeCount.textContent = active;
    completedCount.textContent = completed;
}

// ============================================================================
// UI HELPER FUNCTIONS
// ============================================================================

/**
 * SHOW/HIDE LOADING SPINNER
 * 
 * Displays a loading spinner while fetching data from the backend.
 * Provides visual feedback that something is happening.
 * 
 * @param {boolean} show - Whether to show or hide the loading state
 */
function showLoading(show) {
    loadingState.style.display = show ? 'block' : 'none';
    todoList.style.display = show ? 'none' : 'flex';
    emptyState.style.display = 'none';
}

/**
 * SHOW ERROR MESSAGE
 * 
 * Displays an error message to the user.
 * Auto-hides after 5 seconds for better UX.
 * 
 * WHY SHOW ERRORS TO USERS?
 * - Informs them something went wrong
 * - Suggests what they can do (e.g., check backend is running)
 * - Better than silent failures
 * 
 * @param {string} message - The error message to display
 */
function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'flex';
    
    /**
     * AUTO-HIDE AFTER 5 SECONDS
     * 
     * setTimeout() executes code after a delay.
     * 5000 milliseconds = 5 seconds
     * 
     * Why auto-hide?
     * - Prevents error from cluttering the UI
     * - User can still manually close it
     */
    setTimeout(() => {
        hideError();
    }, 5000);
}

/**
 * HIDE ERROR MESSAGE
 * 
 * Hides the error message.
 * Called by the close button or automatically after 5 seconds.
 */
function hideError() {
    errorMessage.style.display = 'none';
}

/**
 * ESCAPE HTML CHARACTERS
 * 
 * Prevents XSS (Cross-Site Scripting) attacks by escaping HTML.
 * 
 * HOW IT WORKS:
 * 1. Create a temporary div element
 * 2. Set textContent (automatically escapes HTML)
 * 3. Read innerHTML (gets the escaped version)
 * 
 * EXAMPLE:
 * Input:  "<script>alert('XSS')</script>"
 * Output: "<script>alert('XSS')</script>"
 * 
 * WHY IMPORTANT?
 * - Prevents malicious code injection
 * - User input should never be trusted
 * - Always escape before inserting into HTML
 * 
 * @param {string} text - The text to escape
 * @returns {string} - HTML-safe text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================================
// OPTIONAL: SERVICE WORKER FOR OFFLINE SUPPORT
// ============================================================================

/**
 * SERVICE WORKER REGISTRATION
 * 
 * Service Workers enable offline functionality and caching.
 * Currently commented out - uncomment to enable.
 * 
 * WHAT ARE SERVICE WORKERS?
 * - JavaScript that runs in the background
 * - Can intercept network requests
 * - Enable offline functionality
 * - Cache resources for faster loading
 * 
 * WHY COMMENTED OUT?
 * - Requires additional sw.js file
 * - Optional enhancement for this app
 * - Can be added later if needed
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// ============================================================================
// END OF FILE
// ============================================================================
// Made with ❤️ by Bob

// Made with Bob
