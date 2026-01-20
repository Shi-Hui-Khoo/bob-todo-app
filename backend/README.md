# Todo App - Flask Backend

A RESTful API backend for a todo application built with Flask and SQLAlchemy.

## Features

- ✅ Full CRUD operations (Create, Read, Update, Delete)
- ✅ SQLite database with SQLAlchemy ORM
- ✅ CORS enabled for frontend integration
- ✅ Input validation and error handling
- ✅ RESTful API design
- ✅ JSON responses

## Project Structure

```
backend/
├── app.py              # Main Flask application with API routes
├── models.py           # SQLAlchemy Todo model
├── database.py         # Database initialization utilities
├── requirements.txt    # Python dependencies
└── todos.db           # SQLite database (created automatically)
```

## Setup Instructions

### 1. Create Virtual Environment

```bash
cd backend
python3 -m venv venv
```

### 2. Activate Virtual Environment

**On macOS/Linux:**
```bash
source venv/bin/activate
```

**On Windows:**
```bash
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Endpoints

| Method | Endpoint           | Description          | Request Body                                      |
|--------|-------------------|----------------------|---------------------------------------------------|
| GET    | `/todos`          | Get all todos        | None                                              |
| GET    | `/todos/:id`      | Get single todo      | None                                              |
| POST   | `/todos`          | Create new todo      | `{"title": "string", "description": "string"}`    |
| PUT    | `/todos/:id`      | Update todo          | `{"title"?: "string", "description"?: "string", "completed"?: boolean}` |
| DELETE | `/todos/:id`      | Delete todo          | None                                              |
| GET    | `/health`         | Health check         | None                                              |

### Request Examples

#### Create a Todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

#### Get All Todos
```bash
curl http://localhost:5000/api/todos
```

#### Update a Todo
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

#### Delete a Todo
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

### Response Format

**Success Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-01-20T06:30:00.000000"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message description"
}
```

## Database Schema

### Todo Model

| Field       | Type     | Description                    |
|-------------|----------|--------------------------------|
| id          | Integer  | Primary key (auto-increment)   |
| title       | String   | Todo title (required, max 200) |
| description | Text     | Todo description (optional)    |
| completed   | Boolean  | Completion status (default: false) |
| created_at  | DateTime | Creation timestamp (auto)      |

## Development

### Reset Database

If you need to reset the database, you can delete the `todos.db` file and restart the application:

```bash
rm todos.db
python app.py
```

The database will be recreated automatically on startup.

### Testing with curl

Test the health endpoint:
```bash
curl http://localhost:5000/api/health
```

### Common Issues

**Port already in use:**
If port 5000 is already in use, modify the port in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

**CORS errors:**
CORS is already enabled for all origins. If you still face issues, check your frontend URL.

## Technologies Used

- **Flask 3.0.0** - Web framework
- **Flask-SQLAlchemy 3.1.1** - ORM for database operations
- **Flask-CORS 4.0.0** - Cross-Origin Resource Sharing
- **SQLite** - Lightweight database
- **Python 3.8+** - Programming language

## Next Steps

1. Create the frontend application
2. Connect frontend to this API
3. Add authentication (optional)
4. Deploy to production (optional)

## License

MIT