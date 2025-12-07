import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../utils/api';

const Register = () => {
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      switch (role) {
        case 'student':
          await authAPI.registerStudent(formData);
          break;
        case 'participant':
          await authAPI.registerParticipant(formData);
          break;
        case 'organizer':
          await authAPI.registerOrganizer(formData);
          break;
        default:
          setError('Please select a role');
          return;
      }

      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.error || JSON.stringify(err.response?.data) || 'Registration failed');
    }
  };

  if (!role) {
    return (
      <div className="container mt-5">
        <h2 className="text-center text-white mb-4">Register As</h2>
        <div className="role-selection">
          <div className="card role-card" onClick={() => setRole('student')}>
            <div className="card-body">
              <i className="fas fa-user-graduate"></i>
              <h5 className="card-title">Student</h5>
            </div>
          </div>
          <div className="card role-card" onClick={() => setRole('participant')}>
            <div className="card-body">
              <i className="fas fa-users"></i>
              <h5 className="card-title">Participant</h5>
            </div>
          </div>
          <div className="card role-card" onClick={() => setRole('organizer')}>
            <div className="card-body">
              <i className="fas fa-user-tie"></i>
              <h5 className="card-title">Organizer</h5>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="form-container">
        <h2 className="text-center text-white mb-4">
          Register as {role.charAt(0).toUpperCase() + role.slice(1)}
        </h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          {role === 'student' && (
            <>
              <div className="mb-3">
                <label className="form-label">Roll Number</label>
                <input
                  type="text"
                  className="form-control"
                  onChange={(e) => setFormData({ ...formData, roll: e.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Department</label>
                <input
                  type="text"
                  className="form-control"
                  onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
                  required
                />
              </div>
            </>
          )}
          {role === 'participant' && (
            <>
              <div className="mb-3">
                <label className="form-label">College Name</label>
                <input
                  type="text"
                  className="form-control"
                  onChange={(e) => setFormData({ ...formData, college_name: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Contact</label>
                <input
                  type="text"
                  className="form-control"
                  maxLength="10"
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
            </>
          )}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              minLength="6"
            />
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-success flex-grow-1">
              Register
            </button>
            <button type="button" className="btn btn-dark" onClick={() => setRole('')}>
              Back
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
