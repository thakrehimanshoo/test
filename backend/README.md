# Festival Management System - Backend

Django REST API for University Cultural Festival Management System

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure database:
```bash
cp .env.example .env
```

3. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

4. Setup initial data:
```bash
python manage.py setup_data
```

5. Run server:
```bash
python manage.py runserver
```

## Default Admin Credentials

- Username: swapnil, raj, soumojit, sukhomay, shashwat
- Password: admin123

## API Endpoints

### Authentication
- POST /api/register/student/
- POST /api/register/participant/
- POST /api/register/organizer/
- POST /api/login/student/
- POST /api/login/participant/
- POST /api/login/organizer/
- POST /api/login/admin/

### Events
- GET /api/events/
- POST /api/event/create/
- GET /api/events/{event_name}/
- DELETE /api/event/delete/{event_name}/

### Student
- GET /api/student/dashboard/
- POST /api/event/register/student/
- POST /api/event/volunteer/

### Participant
- GET /api/participant/dashboard/
- POST /api/event/register/participant/
- GET /api/guest-houses/
- POST /api/guest-house/book/

### Organizer
- GET /api/organizer/events/
- POST /api/volunteer/approve/
- POST /api/volunteer/reject/
- POST /api/event/set-winners/

### Admin
- CRUD operations on all resources via /api/admin/*
