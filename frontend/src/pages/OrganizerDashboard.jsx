import { Link } from 'react-router-dom';

const OrganizerDashboard = () => {
  return (
    <div className="dashboard-container">
      <h2 className="text-white mb-4">
        <i className="fas fa-user-tie me-2"></i>
        Organizer Dashboard
      </h2>

      <div className="row">
        <div className="col-md-4 mb-4">
          <Link to="/organizer/create-event" className="text-decoration-none">
            <div className="card action-card">
              <div className="card-body text-center">
                <i className="fas fa-plus-circle fa-3x mb-3 text-success"></i>
                <h5 className="card-title">Create Event</h5>
                <p className="card-text">Add new event</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-4">
          <Link to="/organizer/events" className="text-decoration-none">
            <div className="card action-card">
              <div className="card-body text-center">
                <i className="fas fa-calendar-alt fa-3x mb-3 text-success"></i>
                <h5 className="card-title">My Events</h5>
                <p className="card-text">Manage events</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-4">
          <Link to="/profile" className="text-decoration-none">
            <div className="card action-card">
              <div className="card-body text-center">
                <i className="fas fa-user-circle fa-3x mb-3 text-success"></i>
                <h5 className="card-title">Profile</h5>
                <p className="card-text">Edit profile</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
