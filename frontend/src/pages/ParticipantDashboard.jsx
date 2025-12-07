import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { participantAPI } from '../utils/api';
import { Link } from 'react-router-dom';

const ParticipantDashboard = () => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await participantAPI.getDashboard(user.username);
      setDashboard(response.data);
    } catch (error) {
      console.error('Failed to load dashboard', error);
    }
  };

  const handleRegisterEvent = async (eventName) => {
    try {
      await participantAPI.registerEvent({ username: user.username, event_name: eventName });
      setMessage('Successfully registered for event');
      loadDashboard();
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to register');
    }
  };

  if (!dashboard) return <div className="text-center mt-5 text-white">Loading...</div>;

  return (
    <div className="dashboard-container">
      <h2 className="text-white mb-4">
        <i className="fas fa-users me-2"></i>
        Participant Dashboard
      </h2>

      {message && (
        <div className="alert alert-info alert-dismissible fade show">
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

      <div className="mb-4">
        <Link to="/guest-house" className="btn btn-success">
          <i className="fas fa-hotel me-2"></i>
          Book Guest House
        </Link>
      </div>

      <div className="mb-5">
        <h4 className="text-white mb-3">Registered Events</h4>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Time</th>
                <th>Description</th>
                <th>Prize</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.registered_events.map((event) => (
                <tr key={event.event_name}>
                  <td>{event.event_name}</td>
                  <td>{event.date}</td>
                  <td>{event.time}</td>
                  <td>{event.description}</td>
                  <td>₹{event.first_prize_amt}</td>
                </tr>
              ))}
              {dashboard.registered_events.length === 0 && (
                <tr><td colSpan="5" className="text-center">No registered events</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-5">
        <h4 className="text-white mb-3">Available Events</h4>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Time</th>
                <th>Description</th>
                <th>Prize</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.available_events.map((event) => (
                <tr key={event.event_name}>
                  <td>{event.event_name}</td>
                  <td>{event.date}</td>
                  <td>{event.time}</td>
                  <td>{event.description}</td>
                  <td>₹{event.first_prize_amt}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => handleRegisterEvent(event.event_name)}
                    >
                      Register
                    </button>
                  </td>
                </tr>
              ))}
              {dashboard.available_events.length === 0 && (
                <tr><td colSpan="6" className="text-center">No available events</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ParticipantDashboard;
