import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { eventAPI, organizerAPI } from '../utils/api';

const EventDetails = () => {
  const { eventName } = useParams();
  const [data, setData] = useState(null);
  const [message, setMessage] = useState('');
  const [winners, setWinners] = useState({ winner_1: '', winner_2: '', winner_3: '' });
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    loadEventDetails();
    loadParticipants();
  }, [eventName]);

  const loadEventDetails = async () => {
    try {
      const response = await eventAPI.getEventDetails(eventName);
      setData(response.data);
      setWinners({
        winner_1: response.data.event.winner_1 || '',
        winner_2: response.data.event.winner_2 || '',
        winner_3: response.data.event.winner_3 || ''
      });
    } catch (error) {
      console.error('Failed to load event details', error);
    }
  };

  const loadParticipants = async () => {
    try {
      const response = await eventAPI.getEventParticipants(eventName);
      setParticipants(response.data);
    } catch (error) {
      console.error('Failed to load participants', error);
    }
  };

  const handleApprove = async (username) => {
    try {
      await organizerAPI.approveVolunteer({ username, event_name: eventName });
      setMessage('Volunteer approved successfully');
      loadEventDetails();
    } catch (error) {
      setMessage('Failed to approve volunteer');
    }
  };

  const handleReject = async (username) => {
    try {
      await organizerAPI.rejectVolunteer({ username, event_name: eventName });
      setMessage('Volunteer rejected successfully');
      loadEventDetails();
    } catch (error) {
      setMessage('Failed to reject volunteer');
    }
  };

  const handleSetWinners = async (e) => {
    e.preventDefault();
    try {
      await eventAPI.setWinners({ event_name: eventName, ...winners });
      setMessage('Winners set successfully');
      loadEventDetails();
    } catch (error) {
      setMessage('Failed to set winners');
    }
  };

  if (!data) return <div className="text-center mt-5 text-white">Loading...</div>;

  return (
    <div className="dashboard-container">
      <h2 className="text-white mb-4">
        <i className="fas fa-calendar-check me-2"></i>
        {data.event.event_name}
      </h2>

      {message && (
        <div className="alert alert-info alert-dismissible fade show">
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Event Details</h5>
          <p><strong>Date:</strong> {data.event.date}</p>
          <p><strong>Time:</strong> {data.event.time}</p>
          <p><strong>Description:</strong> {data.event.description}</p>
          <p><strong>First Prize:</strong> ₹{data.event.first_prize_amt}</p>
          <p><strong>Second Prize:</strong> ₹{data.event.second_prize_amt}</p>
          <p><strong>Third Prize:</strong> ₹{data.event.third_prize_amt}</p>
        </div>
      </div>

      <div className="mb-5">
        <h4 className="text-white mb-3">Pending Volunteer Applications</h4>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Name</th>
                <th>Roll</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.pending_volunteers.map((volunteer) => (
                <tr key={volunteer.username}>
                  <td>{volunteer.username}</td>
                  <td>{volunteer.name}</td>
                  <td>{volunteer.roll}</td>
                  <td>{volunteer.dept}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-success me-2"
                      onClick={() => handleApprove(volunteer.username)}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleReject(volunteer.username)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
              {data.pending_volunteers.length === 0 && (
                <tr><td colSpan="5" className="text-center">No pending applications</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-5">
        <h4 className="text-white mb-3">Approved Volunteers</h4>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Name</th>
                <th>Roll</th>
                <th>Department</th>
              </tr>
            </thead>
            <tbody>
              {data.sanctioned_volunteers.map((volunteer) => (
                <tr key={volunteer.username}>
                  <td>{volunteer.username}</td>
                  <td>{volunteer.name}</td>
                  <td>{volunteer.roll}</td>
                  <td>{volunteer.dept}</td>
                </tr>
              ))}
              {data.sanctioned_volunteers.length === 0 && (
                <tr><td colSpan="4" className="text-center">No approved volunteers</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-5">
        <h4 className="text-white mb-3">Event Participants</h4>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Name</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((participant) => (
                <tr key={participant.username}>
                  <td>{participant.username}</td>
                  <td>{participant.name}</td>
                  <td><span className="badge bg-info">{participant.type}</span></td>
                </tr>
              ))}
              {participants.length === 0 && (
                <tr><td colSpan="3" className="text-center">No participants yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Set Winners</h5>
          <form onSubmit={handleSetWinners}>
            <div className="mb-3">
              <label className="form-label">First Place</label>
              <select
                className="form-control"
                value={winners.winner_1}
                onChange={(e) => setWinners({ ...winners, winner_1: e.target.value })}
              >
                <option value="">Select Winner</option>
                {participants.map((p) => (
                  <option key={p.username} value={p.username}>{p.username} - {p.name}</option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Second Place</label>
              <select
                className="form-control"
                value={winners.winner_2}
                onChange={(e) => setWinners({ ...winners, winner_2: e.target.value })}
              >
                <option value="">Select Winner</option>
                {participants.map((p) => (
                  <option key={p.username} value={p.username}>{p.username} - {p.name}</option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Third Place</label>
              <select
                className="form-control"
                value={winners.winner_3}
                onChange={(e) => setWinners({ ...winners, winner_3: e.target.value })}
              >
                <option value="">Select Winner</option>
                {participants.map((p) => (
                  <option key={p.username} value={p.username}>{p.username} - {p.name}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-success">
              Set Winners
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
