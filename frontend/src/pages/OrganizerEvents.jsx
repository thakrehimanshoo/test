import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { organizerAPI, eventAPI } from '../utils/api';
import { Link } from 'react-router-dom';

const OrganizerEvents = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const response = await organizerAPI.getEvents(user.username);
      setEvents(response.data);
    } catch (error) {
      console.error('Failed to load events', error);
    }
  };

  const handleDeleteEvent = async (eventName) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;

    try {
      await eventAPI.deleteEvent(eventName);
      setMessage('Event deleted successfully');
      loadEvents();
    } catch (error) {
      setMessage('Failed to delete event');
    }
  };

  return (
    <div className="dashboard-container">
      <h2 className="text-white mb-4">
        <i className="fas fa-calendar-alt me-2"></i>
        My Events
      </h2>

      {message && (
        <div className="alert alert-info alert-dismissible fade show">
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

      <div className="mb-4">
        <Link to="/organizer/create-event" className="btn btn-success">
          <i className="fas fa-plus me-2"></i>
          Create New Event
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Time</th>
              <th>Description</th>
              <th>Prize</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.event_name}>
                <td>{event.event_name}</td>
                <td>{event.date}</td>
                <td>{event.time}</td>
                <td>{event.description}</td>
                <td>₹{event.first_prize_amt}</td>
                <td>
                  <Link
                    to={`/organizer/event/${event.event_name}`}
                    className="btn btn-sm btn-success me-2"
                  >
                    Details
                  </Link>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteEvent(event.event_name)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {events.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">No events created yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrganizerEvents;
