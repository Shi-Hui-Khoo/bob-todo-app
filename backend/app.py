from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, Todo
from database import init_db

app = Flask(__name__)

# Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///todos.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Enable CORS for all routes
CORS(app)

# Initialize database
init_db(app)

# Helper function for error responses
def error_response(message, status_code=400):
    return jsonify({'success': False, 'error': message}), status_code

# Helper function for success responses
def success_response(data, status_code=200):
    return jsonify({'success': True, 'data': data}), status_code


# Routes

@app.route('/api/todos', methods=['GET'])
def get_todos():
    """Get all todos"""
    try:
        todos = Todo.query.order_by(Todo.created_at.desc()).all()
        return success_response([todo.to_dict() for todo in todos])
    except Exception as e:
        return error_response(f"Error fetching todos: {str(e)}", 500)


@app.route('/api/todos/<int:todo_id>', methods=['GET'])
def get_todo(todo_id):
    """Get a single todo by ID"""
    try:
        todo = Todo.query.get(todo_id)
        if not todo:
            return error_response(f"Todo with id {todo_id} not found", 404)
        return success_response(todo.to_dict())
    except Exception as e:
        return error_response(f"Error fetching todo: {str(e)}", 500)


@app.route('/api/todos', methods=['POST'])
def create_todo():
    """Create a new todo"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data or 'title' not in data:
            return error_response("Title is required", 400)
        
        if not data['title'].strip():
            return error_response("Title cannot be empty", 400)
        
        # Create new todo
        new_todo = Todo(
            title=data['title'].strip(),
            description=data.get('description', '').strip() if data.get('description') else None,
            completed=data.get('completed', False)
        )
        
        db.session.add(new_todo)
        db.session.commit()
        
        return success_response(new_todo.to_dict(), 201)
    except Exception as e:
        db.session.rollback()
        return error_response(f"Error creating todo: {str(e)}", 500)


@app.route('/api/todos/<int:todo_id>', methods=['PUT'])
def update_todo(todo_id):
    """Update an existing todo"""
    try:
        todo = Todo.query.get(todo_id)
        if not todo:
            return error_response(f"Todo with id {todo_id} not found", 404)
        
        data = request.get_json()
        if not data:
            return error_response("No data provided", 400)
        
        # Update fields if provided
        if 'title' in data:
            if not data['title'].strip():
                return error_response("Title cannot be empty", 400)
            todo.title = data['title'].strip()
        
        if 'description' in data:
            todo.description = data['description'].strip() if data['description'] else None
        
        if 'completed' in data:
            todo.completed = bool(data['completed'])
        
        db.session.commit()
        
        return success_response(todo.to_dict())
    except Exception as e:
        db.session.rollback()
        return error_response(f"Error updating todo: {str(e)}", 500)


@app.route('/api/todos/<int:todo_id>', methods=['DELETE'])
def delete_todo(todo_id):
    """Delete a todo"""
    try:
        todo = Todo.query.get(todo_id)
        if not todo:
            return error_response(f"Todo with id {todo_id} not found", 404)
        
        db.session.delete(todo)
        db.session.commit()
        
        return success_response({'message': f'Todo {todo_id} deleted successfully'})
    except Exception as e:
        db.session.rollback()
        return error_response(f"Error deleting todo: {str(e)}", 500)


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return success_response({'status': 'healthy', 'message': 'Todo API is running'})


# Error handlers
@app.errorhandler(404)
def not_found(error):
    return error_response("Endpoint not found", 404)


@app.errorhandler(500)
def internal_error(error):
    return error_response("Internal server error", 500)


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

# Made with Bob
