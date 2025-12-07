import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { studentAPI } from '../utils/api';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await studentAPI.getDashboard(user.username);
      setDashboard(response.data);
    } catch (error) {
      console.error('Failed to load dashboard', error);
    }
  };

  const handleRegisterEvent = async (eventName) => {
    try {
      await studentAPI.registerEvent({ username: user.username, event_name: eventName });
      setMessage('Successfully registered for event');
      loadDashboard();
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to register');
    }
  };

  const handleVolunteer = async (eventName) => {
    try {
      await studentAPI.volunteerEvent({ username: user.username, event_name: eventName });
      setMessage('Successfully applied to volunteer');
      loadDashboard();
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to apply');
    }
  };

  if (!dashboard) return <div className="text-center mt-5 text-white">Loading...</div>;

  return (
    <div className="dashboard-container">
      <h2 className="text-white mb-4">
        <i className="fas fa-user-graduate me-2"></i>
        Student Dashboard
      </h2>

      {message && (
        <div className="alert alert-info alert-dismissible fade show">
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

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
        <h4 className="text-white mb-3">Pending Volunteer Applications</h4>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.volunteer_pending.map((event) => (
                <tr key={event.event_name}>
                  <td>{event.event_name}</td>
                  <td>{event.date}</td>
                  <td>{event.time}</td>
                  <td><span className="badge bg-warning">Pending</span></td>
                </tr>
              ))}
              {dashboard.volunteer_pending.length === 0 && (
                <tr><td colSpan="4" className="text-center">No pending applications</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-5">
        <h4 className="text-white mb-3">Approved Volunteer Events</h4>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.volunteer_sanctioned.map((event) => (
                <tr key={event.event_name}>
                  <td>{event.event_name}</td>
                  <td>{event.date}</td>
                  <td>{event.time}</td>
                  <td><span className="badge bg-success">Approved</span></td>
                </tr>
              ))}
              {dashboard.volunteer_sanctioned.length === 0 && (
                <tr><td colSpan="4" className="text-center">No approved volunteer events</td></tr>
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
                      className="btn btn-sm btn-success me-2"
                      onClick={() => handleRegisterEvent(event.event_name)}
                    >
                      Register
                    </button>
                    <button
                      className="btn btn-sm btn-dark"
                      onClick={() => handleVolunteer(event.event_name)}
                    >
                      Volunteer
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

export default StudentDashboard;
