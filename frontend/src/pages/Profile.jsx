import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { profileAPI } from '../utils/api';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    try {
      let response;
      switch (user.role) {
        case 'student':
          response = await profileAPI.getStudentProfile(user.username);
          break;
        case 'participant':
          response = await profileAPI.getParticipantProfile(user.username);
          break;
        case 'organizer':
          response = await profileAPI.getOrganizerProfile(user.username);
          break;
        default:
          return;
      }
      setProfile(response.data);
      setFormData(response.data);
    } catch (error) {
      console.error('Failed to load profile', error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      switch (user.role) {
        case 'student':
          await profileAPI.updateStudentProfile(formData);
          break;
        case 'participant':
          await profileAPI.updateParticipantProfile(formData);
          break;
        case 'organizer':
          await profileAPI.updateOrganizerProfile(formData);
          break;
        default:
          return;
      }
      setMessage('Profile updated successfully');
      setEditing(false);
      loadProfile();
    } catch (error) {
      setMessage('Failed to update profile');
    }
  };

  if (!profile) return <div className="text-center mt-5 text-white">Loading...</div>;

  return (
    <div className="container mt-5">
      <div className="profile-section">
        <h2 className="text-center mb-4">
          <i className="fas fa-user-circle me-2"></i>
          My Profile
        </h2>

        {message && <div className="alert alert-info">{message}</div>}

        {!editing ? (
          <>
            <div className="row">
              <div className="col-md-6 mb-3">
                <strong>Username:</strong> {profile.username}
              </div>
              <div className="col-md-6 mb-3">
                <strong>Name:</strong> {profile.name}
              </div>
              <div className="col-md-6 mb-3">
                <strong>Email:</strong> {profile.email}
              </div>
              {user.role === 'student' && (
                <>
                  <div className="col-md-6 mb-3">
                    <strong>Roll Number:</strong> {profile.roll}
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Department:</strong> {profile.dept}
                  </div>
                </>
              )}
              {user.role === 'participant' && (
                <>
                  <div className="col-md-6 mb-3">
                    <strong>College:</strong> {profile.college_name || 'N/A'}
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Contact:</strong> {profile.contact || 'N/A'}
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Address:</strong> {profile.address || 'N/A'}
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Food Preference:</strong> {profile.food || 'N/A'}
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Accommodation:</strong> {profile.accomodation || 'Not booked'}
                  </div>
                </>
              )}
            </div>
            <button className="btn btn-success mt-3" onClick={() => setEditing(true)}>
              Edit Profile
            </button>
          </>
        ) : (
          <form onSubmit={handleUpdate}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            {user.role === 'participant' && (
              <>
                <div className="mb-3">
                  <label className="form-label">College Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.college_name || ''}
                    onChange={(e) => setFormData({ ...formData, college_name: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Contact</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.contact || ''}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.address || ''}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Food Preference</label>
                  <select
                    className="form-control"
                    value={formData.food || ''}
                    onChange={(e) => setFormData({ ...formData, food: e.target.value })}
                  >
                    <option value="">Select</option>
                    <option value="veg">Vegetarian</option>
                    <option value="non-veg">Non-Vegetarian</option>
                  </select>
                </div>
              </>
            )}
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-success">
                Save Changes
              </button>
              <button type="button" className="btn btn-dark" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
