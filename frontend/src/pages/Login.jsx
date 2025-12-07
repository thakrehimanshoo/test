import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../utils/api';

const Login = () => {
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      let response;
      switch (role) {
        case 'student':
          response = await authAPI.loginStudent(formData);
          break;
        case 'participant':
          response = await authAPI.loginParticipant(formData);
          break;
        case 'organizer':
          response = await authAPI.loginOrganizer(formData);
          break;
        case 'admin':
          response = await authAPI.loginAdmin(formData);
          break;
        default:
          setError('Please select a role');
          return;
      }

      const { access, role: userRole, username, name } = response.data;
      login({ role: userRole, username, name }, access);
      navigate(`/${userRole}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  if (!role) {
    return (
      <div className="container mt-5">
        <h2 className="text-center text-white mb-4">Login As</h2>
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
          <div className="card role-card" onClick={() => setRole('admin')}>
            <div className="card-body">
              <i className="fas fa-user-shield"></i>
              <h5 className="card-title">Admin</h5>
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
          Login as {role.charAt(0).toUpperCase() + role.slice(1)}
        </h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-success flex-grow-1">
              Login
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

export default Login;
