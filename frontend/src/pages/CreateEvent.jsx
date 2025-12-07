import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { eventAPI } from '../utils/api';
import { useNavigate } from 'react-router-dom';

const CreateEvent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    event_name: '',
    date: '',
    time: '',
    description: '',
    first_prize_amt: '',
    second_prize_amt: '',
    third_prize_amt: '',
    org_name: user.username
  });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      await eventAPI.createEvent(formData);
      setMessage('Event created successfully!');
      setTimeout(() => navigate('/organizer/events'), 2000);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to create event');
    }
  };

  return (
    <div className="container mt-5">
      <div className="form-container">
        <h2 className="text-center text-white mb-4">Create New Event</h2>

        {message && (
          <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Event Name</label>
            <input
              type="text"
              className="form-control"
              value={formData.event_name}
              onChange={(e) => setFormData({ ...formData, event_name: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-control"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Time</label>
            <input
              type="time"
              className="form-control"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">First Prize Amount (₹)</label>
            <input
              type="number"
              className="form-control"
              value={formData.first_prize_amt}
              onChange={(e) => setFormData({ ...formData, first_prize_amt: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Second Prize Amount (₹)</label>
            <input
              type="number"
              className="form-control"
              value={formData.second_prize_amt}
              onChange={(e) => setFormData({ ...formData, second_prize_amt: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Third Prize Amount (₹)</label>
            <input
              type="number"
              className="form-control"
              value={formData.third_prize_amt}
              onChange={(e) => setFormData({ ...formData, third_prize_amt: e.target.value })}
            />
          </div>

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-success flex-grow-1">
              Create Event
            </button>
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => navigate('/organizer/events')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
