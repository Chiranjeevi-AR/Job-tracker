# Job Tracker App

A complete Django full-stack application for tracking job applications with user authentication, CRUD operations, filtering, and a REST API.

## Features

✅ **User Authentication**
- Register new users with email validation
- Secure login with password hashing
- Logout functionality
- Protected views with @login_required decorator

✅ **Job Management (CRUD)**
- Create job applications with company, role, and status
- View all your job applications in a clean dashboard
- Update job details anytime
- Delete job applications with confirmation

✅ **Advanced Filtering**
- Filter jobs by status (Applied, Interview, Rejected, Offer)
- Works in both web interface and REST API

✅ **REST API**
- Endpoint: `/api/jobs/`
- Returns JSON format with job data
- Supports status filtering: `/api/jobs/?status=interview`
- Authentication required

✅ **Admin Panel**
- Register Job model in Django admin
- View and manage all jobs
- Filter by status, date, and user
- Search by company name, role, or username

✅ **Responsive UI**
- Bootstrap 5 responsive design
- Clean navigation bar with user info
- Color-coded status badges
- Confirmation dialogs for deletion
- Proper error messages and validation

✅ **Security**
- CSRF protection on all forms
- Login required for all job operations
- Users can only see/edit their own jobs
- Password validators enabled

## Tech Stack

- **Backend**: Django 4.0.1 (latest stable)
- **Database**: SQLite
- **Frontend**: HTML5 + Bootstrap 5
- **ORM**: Django ORM
- **API**: Django REST (JSON)

## Project Structure

```
jobtracker/
├── manage.py
├── db.sqlite3
├── static/
├── templates/
│   ├── base.html
│   └── jobs/
│       ├── login.html
│       ├── register.html
│       ├── job_list.html
│       └── job_form.html
├── jobs/
│   ├── migrations/
│   ├── admin.py
│   ├── forms.py
│   ├── models.py
│   ├── urls.py
│   ├── views.py
│   └── tests.py
└── jobtracker/
    ├── settings.py
    ├── urls.py
    ├── wsgi.py
    └── asgi.py
```

## Installation

### Prerequisites
- Python 3.8+
- pip

### Setup

1. Clone the repository
```bash
git clone https://github.com/Chiranjeevi-AR/Job-tracker.git
cd Job-tracker/jobtracker
```

2. Create a virtual environment
```bash
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
```

3. Install dependencies
```bash
pip install django
```

4. Run migrations
```bash
python manage.py migrate
```

5. Create a superuser (for admin panel)
```bash
python manage.py createsuperuser
```

6. Start the development server
```bash
python manage.py runserver
```

7. Access the application
- Main app: http://localhost:8000
- Admin panel: http://localhost:8000/admin/

## Usage

### Register & Login
1. Go to http://localhost:8000/register/
2. Create an account with username, email, and password
3. You'll be automatically logged in and redirected to your jobs dashboard

### Add Jobs
1. Click "Add Job" button
2. Enter company name, role/position, and initial status
3. Submit to save

### View & Filter Jobs
1. Dashboard shows all your job applications
2. Use the status filter dropdown to filter by Applied, Interview, Rejected, or Offer
3. See color-coded badges for each status

### Edit/Delete Jobs
1. Click "Edit" to modify job details
2. Click "Delete" to remove a job (confirmation required)

### REST API
Get all your jobs as JSON:
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/jobs/
```

Filter by status:
```bash
curl http://localhost:8000/api/jobs/?status=interview
```

Response format:
```json
{
  "count": 5,
  "jobs": [
    {
      "id": 1,
      "company_name": "Google",
      "role": "Software Engineer",
      "status": "interview",
      "applied_date": "2026-02-20T10:30:00Z",
      "updated_date": "2026-02-20T15:45:00Z",
      "user": 1
    }
  ]
}
```

## Models

### Job Model
```python
- user: ForeignKey to User (one-to-many)
- company_name: CharField (max 200)
- role: CharField (max 200)
- status: CharField (choices: applied, interview, rejected, offer)
- applied_date: DateTimeField (auto_now_add)
- updated_date: DateTimeField (auto_now)
```

## API Endpoints

| Endpoint | Method | Description | Auth |
|----------|--------|-------------|------|
| `/` | GET | Home/redirect | No |
| `/register/` | GET, POST | User registration | No |
| `/login/` | GET, POST | User login | No |
| `/logout/` | GET | User logout | Yes |
| `/jobs/` | GET | List user's jobs with optional status filter | Yes |
| `/jobs/create/` | GET, POST | Create new job | Yes |
| `/jobs/<id>/edit/` | GET, POST | Edit existing job | Yes |
| `/jobs/<id>/delete/` | POST | Delete job | Yes |
| `/api/jobs/` | GET | REST API - get jobs as JSON | Yes |

## Query Parameters

### Status Filter
Available for both web and API endpoints:
```
?status=applied
?status=interview
?status=rejected
?status=offer
```

Example:
```
http://localhost:8000/jobs/?status=interview
http://localhost:8000/api/jobs/?status=offer
```

## Admin Panel

Access at http://localhost:8000/admin/

**Features:**
- View all jobs across all users
- Filter by status, date, and user
- Search by company name, role, or username
- Add/edit/delete jobs
- Readonly fields: applied_date, updated_date, user (on edit)

## Forms

### UserRegisterForm
- Username (required, unique)
- Email (required, valid format)
- Password (required, min 8 chars)
- Password confirmation (must match)

### UserLoginForm
- Username (required)
- Password (required)

### JobForm
- Company name (required, max 200 chars)
- Role/Position (required, max 200 chars)
- Status (required, choose from dropdown)

## Security Features

- CSRF token protection on all POST requests
- Password hashing with Django's built-in validators
- Login required decorator for all job operations
- Users can only access their own jobs
- Admin panel password protected
- Form validation and error handling

## Testing

Run the test suite:
```bash
python manage.py test
```

## Deployment

For production deployment:

1. Update `settings.py`:
   - Set `DEBUG = False`
   - Add your domain to `ALLOWED_HOSTS`
   - Use a production database (PostgreSQL recommended)
   - Generate a new `SECRET_KEY`

2. Collect static files:
```bash
python manage.py collectstatic
```

3. Use a production server (Gunicorn, uWSGI, etc.)
4. Use a reverse proxy (Nginx, Apache)
5. Set up HTTPS with SSL certificate

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

Created by Chiranjeevi AR

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Status**: Fully functional and tested ✅
**Version**: 1.0.0
**Last Updated**: February 20, 2026
