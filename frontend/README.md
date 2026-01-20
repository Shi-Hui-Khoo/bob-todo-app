# Todo App Frontend

A modern, responsive frontend for the Todo application built with vanilla HTML, CSS, and JavaScript.

## Features

- ✨ Clean and modern UI design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Beautiful gradient background
- 📊 Real-time statistics (Total, Active, Completed)
- 🔍 Filter todos by status (All, Active, Completed)
- ✅ Toggle todo completion
- 🗑️ Delete todos
- 📝 Add todos with optional descriptions
- ⚡ Fast and lightweight (no frameworks)
- 🎯 Smooth animations and transitions
- ♿ Accessible design

## Getting Started

### Prerequisites

- Backend API running on `http://localhost:5000`
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Navigate to the frontend directory:
```bash
cd todo-app/frontend
```

2. Open `index.html` in your browser:
   - **Option 1**: Double-click `index.html`
   - **Option 2**: Use a local server (recommended)

### Using a Local Server (Recommended)

Using a local server prevents CORS issues and provides a better development experience.

#### Python (Built-in)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open: `http://localhost:8000`

#### Node.js (http-server)
```bash
# Install globally
npm install -g http-server

# Run server
http-server -p 8000
```

Then open: `http://localhost:8000`

#### VS Code Live Server Extension
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## Usage

### Adding a Todo
1. Type your todo title in the input field
2. (Optional) Add a description in the textarea
3. Click "Add Todo" or press Enter

### Managing Todos
- **Complete**: Click the checkbox next to a todo
- **Delete**: Click the "Delete" button
- **Filter**: Use the filter buttons (All, Active, Completed)

### Statistics
View real-time counts of:
- Total todos
- Active (incomplete) todos
- Completed todos

## File Structure

```
frontend/
├── index.html      # Main HTML structure
├── styles.css      # Responsive CSS styling
├── app.js          # JavaScript for API interactions
└── README.md       # This file
```

## API Integration

The frontend connects to the backend API at `http://localhost:5000/api`.

### Endpoints Used
- `GET /api/todos` - Fetch all todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

### Error Handling
- Connection errors are displayed with user-friendly messages
- Automatic retry suggestions
- Error messages auto-dismiss after 5 seconds

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --success-color: #10b981;
    --danger-color: #ef4444;
    /* ... more colors */
}
```

### API URL
Change the API base URL in `app.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## Troubleshooting

### "Endpoint not found" Error
- Ensure the backend is running on `http://localhost:5000`
- Check that you're using the correct API endpoints
- Verify CORS is enabled in the backend

### CORS Issues
- Use a local server instead of opening `index.html` directly
- Ensure the backend has CORS enabled (already configured)

### Todos Not Loading
1. Check browser console for errors (F12)
2. Verify backend is running: `http://localhost:5000/api/health`
3. Check network tab for failed requests

## Performance

- Lightweight: ~15KB total (HTML + CSS + JS)
- No external dependencies
- Fast load times
- Smooth animations with CSS transitions

## Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- High contrast ratios
- Focus indicators
- Reduced motion support

## Future Enhancements

- [ ] Offline support with Service Worker
- [ ] Local storage backup
- [ ] Drag and drop reordering
- [ ] Todo categories/tags
- [ ] Due dates
- [ ] Search functionality
- [ ] Dark mode toggle
- [ ] Export/Import todos

## Made with ❤️ by Bob