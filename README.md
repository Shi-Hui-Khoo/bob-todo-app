# 📝 Todo App

A full-stack todo application with a Flask backend and vanilla JavaScript frontend.

## 🌟 Features

### Backend
- RESTful API with Flask
- SQLite database with SQLAlchemy ORM
- CORS enabled for frontend integration
- Comprehensive error handling
- Input validation

### Frontend
- Modern, responsive UI design
- Real-time statistics (Total, Active, Completed)
- Filter todos by status
- Add, complete, and delete todos
- Smooth animations and transitions
- Mobile-friendly design

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Modern web browser

### Installation

1. **Clone or navigate to the project:**
```bash
cd todo-app
```

2. **Set up the backend:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

3. **Start the application:**

**Option A - Use the startup script (macOS/Linux):**
```bash
cd ..  # Back to todo-app directory
./start-app.sh
```

**Option B - Manual start:**

Terminal 1 (Backend):
```bash
cd backend
source venv/bin/activate
python3 app.py
```

Terminal 2 (Frontend):
```bash
cd frontend
python3 -m http.server 8000
```

4. **Access the application:**
- Frontend: http://localhost:8000
- Backend API: http://localhost:5000/api

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── app.py              # Flask application
│   ├── models.py           # Database models
│   ├── database.py         # Database initialization
│   ├── requirements.txt    # Python dependencies
│   ├── README.md          # Backend documentation
│   └── instance/
│       └── todos.db       # SQLite database (auto-created)
├── frontend/
│   ├── index.html         # Main HTML structure
│   ├── styles.css         # Responsive styling
│   ├── app.js             # JavaScript logic
│   └── README.md          # Frontend documentation
├── start-app.sh           # Startup script
└── README.md              # This file
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get specific todo |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |

### Example API Requests

**Create a todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

**Get all todos:**
```bash
curl http://localhost:5000/api/todos
```

**Update a todo:**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## 🎨 Frontend Features

- **Add Todos**: Enter title and optional description
- **Complete Todos**: Click checkbox to mark as done
- **Delete Todos**: Remove unwanted todos
- **Filter**: View All, Active, or Completed todos
- **Statistics**: Real-time counts of your todos
- **Responsive**: Works on desktop, tablet, and mobile

## 🛠️ Development

### Backend Development
```bash
cd backend
source venv/bin/activate
python3 app.py
```

The backend runs on `http://localhost:5000` with debug mode enabled.

### Frontend Development

Use any local server. Examples:

**Python:**
```bash
cd frontend
python3 -m http.server 8000
```

**Node.js (http-server):**
```bash
npm install -g http-server
cd frontend
http-server -p 8000
```

**VS Code Live Server:**
- Install "Live Server" extension
- Right-click `index.html`
- Select "Open with Live Server"

## 🐛 Troubleshooting

### "Endpoint not found" Error
- Ensure backend is running on `http://localhost:5000`
- Check that you're accessing `/api/` endpoints
- Verify CORS is enabled (already configured)

### Backend won't start
- Activate virtual environment: `source venv/bin/activate`
- Install dependencies: `pip install -r requirements.txt`
- Check Python version: `python3 --version` (need 3.8+)

### Frontend can't connect to backend
- Verify backend is running: `curl http://localhost:5000/api/health`
- Check browser console for errors (F12)
- Ensure you're using a local server, not opening HTML directly

### Database issues
- Delete `backend/instance/todos.db` to reset
- Restart the backend server

## 📦 Dependencies

### Backend
- Flask 3.0.0
- Flask-SQLAlchemy 3.1.1
- Flask-CORS 4.0.0
- python-dotenv 1.0.0

### Frontend
- No external dependencies (vanilla JavaScript)

## 🔒 Security Notes

This is a development application. For production:
- Add authentication/authorization
- Use environment variables for configuration
- Enable HTTPS
- Add rate limiting
- Implement input sanitization
- Use a production database (PostgreSQL, MySQL)
- Add logging and monitoring

## 🚀 Future Enhancements

- [ ] User authentication
- [ ] Todo categories/tags
- [ ] Due dates and reminders
- [ ] Search functionality
- [ ] Drag and drop reordering
- [ ] Dark mode
- [ ] Export/Import todos
- [ ] Offline support with Service Worker
- [ ] Real-time updates with WebSockets

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Made with ❤️ by Bob

---

**Need help?** Check the individual README files in `backend/` and `frontend/` directories for more detailed information.