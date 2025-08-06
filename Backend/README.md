# 🚀 Django API JWT - Task Management System

> A production-ready Django REST API with JWT authentication for comprehensive task management

[![Django](https://img.shields.io/badge/Django-4.2.0-green.svg)](https://www.djangoproject.com/)
[![DRF](https://img.shields.io/badge/Django%20REST%20Framework-3.14.0-red.svg)](https://www.django-rest-framework.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Ready-blue.svg)](https://www.postgresql.org/)
[![JWT](https://img.shields.io/badge/JWT-Authentication-orange.svg)](https://jwt.io/)

## � Overview

This project is a comprehensive **Task Management REST API** built with Django and Django REST Framework. It features secure JWT authentication, complete CRUD operations for tasks, advanced filtering, pagination, and user-specific task management. The system is designed with production-ready practices including PostgreSQL database support, environment-based configuration, and security best practices.

### ✨ Key Features

- 🔐 **JWT Authentication** - Secure token-based authentication with refresh capabilities
- 📋 **Complete Task Management** - Create, read, update, delete tasks with rich metadata
- 👤 **User Isolation** - Each user can only access their own tasks
- 🔍 **Advanced Filtering** - Filter tasks by status, priority, and custom criteria
- 📄 **Pagination** - Efficient handling of large datasets
- 📊 **Analytics** - Real-time task statistics and insights
- 🗄️ **PostgreSQL Ready** - Production database configuration
- 🌐 **CORS Enabled** - Frontend integration ready
- 🔒 **Security First** - Input validation, permission checks, and secure defaults

## 🏗️ Architecture

### Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Backend Framework** | Django 4.2.0 | Core application framework |
| **API Framework** | Django REST Framework 3.14.0 | RESTful API capabilities |
| **Authentication** | SimpleJWT 5.2.2 | JWT token management |
| **Database** | PostgreSQL | Production-ready relational database |
| **CORS Handling** | django-cors-headers 4.0.0 | Cross-origin request management |
| **Configuration** | python-decouple 3.8 | Environment-based settings |

### Project Structure

```
Django_api_jwt/
├── � authentication/          # User authentication system
│   ├── serializers.py         # User data validation & serialization
│   ├── views.py               # Authentication endpoints
│   └── urls.py                # Authentication routes
├── � tasks/                  # Task management system
│   ├── models.py              # Task data models
│   ├── serializers.py         # Task data validation & serialization
│   ├── views.py               # Task CRUD endpoints
│   └── urls.py                # Task routes
├── � django_api_jwt/         # Project configuration
│   ├── settings.py            # Application settings
│   └── urls.py                # Main URL routing
├── � requirements.txt        # Python dependencies
├── 📄 .env                    # Environment variables
└── � manage.py              # Django management utility
```

## � Quick Start

### Prerequisites

- Python 3.8+
- PostgreSQL 12+
- pip (Python package manager)

### 1. Environment Setup

```bash
# Clone the repository
git clone <repository-url>
cd Django_api_jwt

# Create virtual environment
python -m venv env_django
source env_django/bin/activate  # On Windows: env_django\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Database Configuration

**Option A: PostgreSQL (Recommended for Production)**

```bash
# Install PostgreSQL (Ubuntu/Debian)
sudo apt update && sudo apt install postgresql postgresql-contrib

# Create database and user
sudo -u postgres psql
CREATE DATABASE django_api_jwt;
CREATE USER django_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE django_api_jwt TO django_user;
ALTER USER django_user CREATEDB;
\q
```

**Option B: SQLite (Development Only)**

For development, you can use SQLite by updating the database configuration in settings.py.

### 3. Environment Variables

Create a `.env` file in the project root:

```env
# Database Configuration
DB_NAME=django_api_jwt
DB_USER=django_user
DB_PASSWORD=your_secure_password
DB_HOST=localhost
DB_PORT=5432

# Security
SECRET_KEY=your-super-secret-key-here
DEBUG=True

# Optional: Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your_email@domain.com
EMAIL_HOST_PASSWORD=your_email_password
```

### 4. Database Migration

```bash
# Create and apply migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser
```

### 5. Run the Server

```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000`

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/register/` | Register new user | ❌ |
| `POST` | `/api/auth/login/` | User login | ❌ |
| `GET` | `/api/auth/profile/` | Get user profile | ✅ |
| `POST` | `/api/token/refresh/` | Refresh access token | ❌ |

### Task Management Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/api/tasks/` | List user tasks | ✅ |
| `POST` | `/api/tasks/` | Create new task | ✅ |
| `GET` | `/api/tasks/{id}/` | Get specific task | ✅ |
| `PUT` | `/api/tasks/{id}/` | Update task | ✅ |
| `DELETE` | `/api/tasks/{id}/` | Delete task | ✅ |
| `GET` | `/api/tasks/stats/` | Get task statistics | ✅ |

### Query Parameters

**Task Filtering:**
- `?status=pending|in_progress|completed` - Filter by task status
- `?priority=low|medium|high` - Filter by task priority
- `?page=N` - Pagination page number
- `?page_size=N` - Items per page (max 100)

## � API Usage Examples

### User Registration

```bash
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "password": "securepassword123",
    "password_confirm": "securepassword123"
  }'
```

### User Login

```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "securepassword123"
  }'
```

### Create Task

```bash
curl -X POST http://localhost:8000/api/tasks/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "title": "Complete project documentation",
    "text": "Write comprehensive API documentation",
    "priority": "high",
    "status": "in_progress",
    "due_date": "2025-08-01T23:59:59Z"
  }'
```

### List Tasks with Filters

```bash
# Get all high-priority pending tasks
curl -X GET "http://localhost:8000/api/tasks/?status=pending&priority=high" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# Get tasks with pagination
curl -X GET "http://localhost:8000/api/tasks/?page=2&page_size=5" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Get Task Statistics

```bash
curl -X GET http://localhost:8000/api/tasks/stats/ \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 🗄️ Data Models

### User Model
- Extends Django's built-in User model
- Fields: `username`, `email`, `first_name`, `last_name`, `date_joined`

### Task Model

```python
class Task(models.Model):
    title = models.CharField(max_length=200)
    text = models.TextField(blank=True, null=True)
    priority = models.CharField(choices=['low', 'medium', 'high'], default='medium')
    status = models.CharField(choices=['pending', 'in_progress', 'completed'], default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    due_date = models.DateTimeField(blank=True, null=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='tasks')
```

## � Security Features

### Authentication & Authorization
- **JWT Tokens**: Secure, stateless authentication
- **Token Rotation**: Automatic refresh token rotation for enhanced security
- **User Isolation**: Users can only access their own resources
- **Permission Classes**: Fine-grained access control

### Input Validation
- **Serializer Validation**: Comprehensive input validation using DRF serializers
- **Password Security**: Minimum length requirements, confirmation validation
- **Data Sanitization**: Automatic input sanitization and validation

### Security Configuration
- **CORS Policy**: Configured for development and production environments
- **Environment Variables**: Sensitive data stored in environment variables
- **Database Security**: Connection pooling and optimized database settings

## ⚙️ Configuration

### JWT Settings

```python
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=1),
    'ROTATE_REFRESH_TOKENS': True,
    'BLACKLIST_AFTER_ROTATION': True,
    'ALGORITHM': 'HS256',
}
```

### Database Configuration

**PostgreSQL (Production):**
```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': config('DB_NAME'),
        'USER': config('DB_USER'),
        'PASSWORD': config('DB_PASSWORD'),
        'HOST': config('DB_HOST'),
        'PORT': config('DB_PORT'),
        'OPTIONS': {
            'connect_timeout': 10,
        },
        'CONN_MAX_AGE': 600,
        'ATOMIC_REQUESTS': True,
    }
}
```

## � Deployment

### Production Checklist

- [ ] Set `DEBUG = False`
- [ ] Configure production database (PostgreSQL)
- [ ] Set up proper CORS origins
- [ ] Use environment variables for secrets
- [ ] Configure static files serving
- [ ] Set up logging
- [ ] Configure SSL/HTTPS
- [ ] Set up monitoring

### Environment Variables for Production

```env
DEBUG=False
SECRET_KEY=production-secret-key
DB_NAME=production_db
DB_USER=production_user
DB_PASSWORD=secure_production_password
DB_HOST=your-postgres-host
DB_PORT=5432
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://app.yourdomain.com
```

## 🧪 Development Commands

```bash
# Run development server
python manage.py runserver

# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run tests
python manage.py test

# Open Django shell
python manage.py shell

# Collect static files (production)
python manage.py collectstatic
```

## 📊 API Response Examples

### Successful Task Creation

```json
{
  "id": 1,
  "title": "Complete project documentation",
  "text": "Write comprehensive API documentation",
  "priority": "high",
  "status": "in_progress",
  "created_at": "2025-07-28T10:30:00Z",
  "updated_at": "2025-07-28T10:30:00Z",
  "due_date": "2025-08-01T23:59:59Z",
  "user": "johndoe"
}
```

### Task Statistics Response

```json
{
  "total_tasks": 25,
  "pending_tasks": 8,
  "in_progress_tasks": 7,
  "completed_tasks": 10,
  "high_priority_tasks": 5,
  "medium_priority_tasks": 15,
  "low_priority_tasks": 5
}
```

### Paginated Task List

```json
{
  "count": 45,
  "next": "http://localhost:8000/api/tasks/?page=3",
  "previous": "http://localhost:8000/api/tasks/?page=1",
  "results": [
    {
      "id": 1,
      "title": "Task 1",
      "text": "Description",
      "priority": "medium",
      "status": "pending",
      "created_at": "2025-07-28T10:30:00Z",
      "updated_at": "2025-07-28T10:30:00Z",
      "due_date": null,
      "user": "johndoe"
    }
  ]
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Django and Django REST Framework communities
- SimpleJWT for excellent JWT implementation
- PostgreSQL for robust database capabilities

---

**Built with ❤️ using Django and modern web technologies**


