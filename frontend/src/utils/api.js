import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  registerStudent: (data) => api.post('/register/student/', data),
  registerParticipant: (data) => api.post('/register/participant/', data),
  registerOrganizer: (data) => api.post('/register/organizer/', data),
  loginStudent: (data) => api.post('/login/student/', data),
  loginParticipant: (data) => api.post('/login/participant/', data),
  loginOrganizer: (data) => api.post('/login/organizer/', data),
  loginAdmin: (data) => api.post('/login/admin/', data),
};

export const profileAPI = {
  getStudentProfile: (username) => api.get(`/profile/student/?username=${username}`),
  updateStudentProfile: (data) => api.put('/profile/student/', data),
  getParticipantProfile: (username) => api.get(`/profile/participant/?username=${username}`),
  updateParticipantProfile: (data) => api.put('/profile/participant/', data),
  getOrganizerProfile: (username) => api.get(`/profile/organizer/?username=${username}`),
  updateOrganizerProfile: (data) => api.put('/profile/organizer/', data),
};

export const eventAPI = {
  getAllEvents: () => api.get('/events/'),
  getEventDetails: (eventName) => api.get(`/events/${eventName}/`),
  getEventParticipants: (eventName) => api.get(`/events/${eventName}/participants/`),
  createEvent: (data) => api.post('/event/create/', data),
  deleteEvent: (eventName) => api.delete(`/event/delete/${eventName}/`),
  setWinners: (data) => api.post('/event/set-winners/', data),
};

export const studentAPI = {
  getDashboard: (username) => api.get(`/student/dashboard/?username=${username}`),
  registerEvent: (data) => api.post('/event/register/student/', data),
  volunteerEvent: (data) => api.post('/event/volunteer/', data),
};

export const participantAPI = {
  getDashboard: (username) => api.get(`/participant/dashboard/?username=${username}`),
  registerEvent: (data) => api.post('/event/register/participant/', data),
  getGuestHouses: (availableOnly = true) => api.get(`/guest-houses/?available_only=${availableOnly}`),
  bookRoom: (data) => api.post('/guest-house/book/', data),
};

export const organizerAPI = {
  getEvents: (username) => api.get(`/organizer/events/?username=${username}`),
  approveVolunteer: (data) => api.post('/volunteer/approve/', data),
  rejectVolunteer: (data) => api.post('/volunteer/reject/', data),
};

export const adminAPI = {
  getStudents: () => api.get('/admin/students/'),
  createStudent: (data) => api.post('/admin/students/', data),
  deleteStudent: (username) => api.delete(`/admin/students/${username}/`),
  getParticipants: () => api.get('/admin/participants/'),
  createParticipant: (data) => api.post('/admin/participants/', data),
  deleteParticipant: (username) => api.delete(`/admin/participants/${username}/`),
  getOrganizers: () => api.get('/admin/organizers/'),
  createOrganizer: (data) => api.post('/admin/organizers/', data),
  deleteOrganizer: (username) => api.delete(`/admin/organizers/${username}/`),
  getEvents: () => api.get('/admin/events/'),
  createEvent: (data) => api.post('/admin/events/', data),
  deleteEvent: (eventName) => api.delete(`/admin/events/${eventName}/`),
  getGuestHouses: () => api.get('/admin/guest-houses/'),
  createGuestHouse: (data) => api.post('/admin/guest-houses/', data),
  deleteGuestHouse: (name) => api.delete(`/admin/guest-houses/${name}/`),
  getStudentEvents: () => api.get('/admin/student-events/'),
  createStudentEvent: (data) => api.post('/admin/student-events/', data),
  getParticipantEvents: () => api.get('/admin/participant-events/'),
  createParticipantEvent: (data) => api.post('/admin/participant-events/', data),
  getVolunteerEvents: () => api.get('/admin/volunteer-events/'),
  createVolunteerEvent: (data) => api.post('/admin/volunteer-events/', data),
};

export default api;
