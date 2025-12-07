# University Cultural Festival Management System

Complete festival management platform with React frontend and Django REST API backend.

## Features

### User Roles
- **Students**: Register for events, apply as volunteers
- **Participants**: Register for events, book guest houses
- **Organizers**: Create events, manage volunteers, set winners
- **Admin**: Full system management and CRUD operations

### Core Functionality
- Event creation and management
- User registration and authentication
- Volunteer coordination
- Guest house booking system
- Prize distribution management
- Role-based access control

## Tech Stack

### Backend
- Django 4.2
- Django REST Framework
- PostgreSQL
- JWT Authentication
- CORS support

### Frontend
- React 18
- React Router
- Axios
- Bootstrap 5
- Font Awesome

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL

### Backend Setup

```bash
cd backend

pip install -r requirements.txt

cp .env.example .env

createdb festivaldb

python manage.py makemigrations
python manage.py migrate

python manage.py setup_data

python manage.py runserver
```

Backend runs on http://localhost:8000

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on http://localhost:3000

## Default Admin Credentials

Username: swapnil, raj, soumojit, sukhomay, shashwat
Password: admin123

## API Endpoints

### Authentication
- POST /api/register/{role}/
- POST /api/login/{role}/

### Events
- GET /api/events/
- POST /api/event/create/
- GET /api/events/{event_name}/

### Student
- GET /api/student/dashboard/
- POST /api/event/register/student/
- POST /api/event/volunteer/

### Participant
- GET /api/participant/dashboard/
- POST /api/event/register/participant/
- POST /api/guest-house/book/

### Organizer
- GET /api/organizer/events/
- POST /api/volunteer/approve/
- POST /api/event/set-winners/

### Admin
- Full CRUD on /api/admin/*

## Database Schema

### Tables
- student
- participant
- organizer
- admin
- event
- student_event
- participant_event
- volunteer_event
- guest_house

## Project Structure

```
.
├── backend/
│   ├── api/
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   └── urls.py
│   ├── festival/
│   │   ├── settings.py
│   │   └── urls.py
│   └── manage.py
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── context/
    │   ├── utils/
    │   └── App.jsx
    └── package.json
```

## Development

Backend: Django development server with auto-reload
Frontend: Vite dev server with hot module replacement

## License

Educational project for university festival management
