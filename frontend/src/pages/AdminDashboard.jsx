import { useState, useEffect } from 'react';
import { adminAPI } from '../utils/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('students');
  const [data, setData] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    try {
      let response;
      switch (activeTab) {
        case 'students':
          response = await adminAPI.getStudents();
          break;
        case 'participants':
          response = await adminAPI.getParticipants();
          break;
        case 'organizers':
          response = await adminAPI.getOrganizers();
          break;
        case 'events':
          response = await adminAPI.getEvents();
          break;
        case 'guesthouses':
          response = await adminAPI.getGuestHouses();
          break;
        default:
          return;
      }
      setData(response.data);
    } catch (error) {
      console.error('Failed to load data', error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      switch (activeTab) {
        case 'students':
          await adminAPI.deleteStudent(id);
          break;
        case 'participants':
          await adminAPI.deleteParticipant(id);
          break;
        case 'organizers':
          await adminAPI.deleteOrganizer(id);
          break;
        case 'events':
          await adminAPI.deleteEvent(id);
          break;
        case 'guesthouses':
          await adminAPI.deleteGuestHouse(id);
          break;
        default:
          return;
      }
      setMessage('Item deleted successfully');
      loadData();
    } catch (error) {
      setMessage('Failed to delete item');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      switch (activeTab) {
        case 'students':
          await adminAPI.createStudent(formData);
          break;
        case 'participants':
          await adminAPI.createParticipant(formData);
          break;
        case 'organizers':
          await adminAPI.createOrganizer(formData);
          break;
        case 'events':
          await adminAPI.createEvent(formData);
          break;
        case 'guesthouses':
          await adminAPI.createGuestHouse(formData);
          break;
        default:
          return;
      }
      setMessage('Item created successfully');
      setShowForm(false);
      setFormData({});
      loadData();
    } catch (error) {
      setMessage(error.response?.data?.error || JSON.stringify(error.response?.data) || 'Failed to create item');
    }
  };

  const renderForm = () => {
    if (!showForm) return null;

    return (
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Add New {activeTab.slice(0, -1)}</h5>
          <form onSubmit={handleSubmit}>
            {activeTab === 'students' && (
              <>
                <input className="form-control mb-2" placeholder="Username" required
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                <input className="form-control mb-2" placeholder="Name" required
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                <input className="form-control mb-2" placeholder="Email" type="email" required
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                <input className="form-control mb-2" placeholder="Roll Number" required
                  onChange={(e) => setFormData({ ...formData, roll: e.target.value })} />
                <input className="form-control mb-2" placeholder="Department" required
                  onChange={(e) => setFormData({ ...formData, dept: e.target.value })} />
                <input className="form-control mb-2" type="password" placeholder="Password" required
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
              </>
            )}
            {activeTab === 'participants' && (
              <>
                <input className="form-control mb-2" placeholder="Username" required
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                <input className="form-control mb-2" placeholder="Name" required
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                <input className="form-control mb-2" placeholder="Email" type="email" required
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                <input className="form-control mb-2" placeholder="College Name"
                  onChange={(e) => setFormData({ ...formData, college_name: e.target.value })} />
                <input className="form-control mb-2" placeholder="Address"
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
                <input className="form-control mb-2" placeholder="Contact"
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })} />
                <input className="form-control mb-2" type="password" placeholder="Password" required
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
              </>
            )}
            {activeTab === 'organizers' && (
              <>
                <input className="form-control mb-2" placeholder="Username" required
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                <input className="form-control mb-2" placeholder="Name" required
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                <input className="form-control mb-2" placeholder="Email" type="email" required
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                <input className="form-control mb-2" type="password" placeholder="Password" required
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
              </>
            )}
            {activeTab === 'events' && (
              <>
                <input className="form-control mb-2" placeholder="Event Name" required
                  onChange={(e) => setFormData({ ...formData, event_name: e.target.value })} />
                <input className="form-control mb-2" type="date" placeholder="Date" required
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                <input className="form-control mb-2" type="time" placeholder="Time" required
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })} />
                <textarea className="form-control mb-2" placeholder="Description"
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}></textarea>
                <input className="form-control mb-2" type="number" placeholder="First Prize"
                  onChange={(e) => setFormData({ ...formData, first_prize_amt: e.target.value })} />
                <input className="form-control mb-2" type="number" placeholder="Second Prize"
                  onChange={(e) => setFormData({ ...formData, second_prize_amt: e.target.value })} />
                <input className="form-control mb-2" type="number" placeholder="Third Prize"
                  onChange={(e) => setFormData({ ...formData, third_prize_amt: e.target.value })} />
                <input className="form-control mb-2" placeholder="Organizer Username" required
                  onChange={(e) => setFormData({ ...formData, org_name: e.target.value })} />
              </>
            )}
            {activeTab === 'guesthouses' && (
              <>
                <input className="form-control mb-2" placeholder="Guest House Name" required
                  onChange={(e) => setFormData({ ...formData, guest_house_name: e.target.value })} />
                <input className="form-control mb-2" type="number" placeholder="Total Rooms" required
                  onChange={(e) => setFormData({ ...formData, total_rooms: e.target.value })} />
                <input className="form-control mb-2" type="number" placeholder="Available Rooms" required
                  onChange={(e) => setFormData({ ...formData, available_rooms: e.target.value })} />
                <input className="form-control mb-2" type="number" placeholder="Price" required
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
              </>
            )}
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-success">Create</button>
              <button type="button" className="btn btn-dark" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const renderTable = () => {
    return (
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              {activeTab === 'students' && (
                <>
                  <th>Username</th>
                  <th>Name</th>
                  <th>Roll</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Actions</th>
                </>
              )}
              {activeTab === 'participants' && (
                <>
                  <th>Username</th>
                  <th>Name</th>
                  <th>College</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </>
              )}
              {activeTab === 'organizers' && (
                <>
                  <th>Username</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </>
              )}
              {activeTab === 'events' && (
                <>
                  <th>Event Name</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Organizer</th>
                  <th>Prize</th>
                  <th>Actions</th>
                </>
              )}
              {activeTab === 'guesthouses' && (
                <>
                  <th>Name</th>
                  <th>Total Rooms</th>
                  <th>Available</th>
                  <th>Price</th>
                  <th>Actions</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.username || item.event_name || item.guest_house_name}>
                {activeTab === 'students' && (
                  <>
                    <td>{item.username}</td>
                    <td>{item.name}</td>
                    <td>{item.roll}</td>
                    <td>{item.dept}</td>
                    <td>{item.email}</td>
                    <td>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.username)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === 'participants' && (
                  <>
                    <td>{item.username}</td>
                    <td>{item.name}</td>
                    <td>{item.college_name}</td>
                    <td>{item.email}</td>
                    <td>{item.contact}</td>
                    <td>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.username)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === 'organizers' && (
                  <>
                    <td>{item.username}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.username)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === 'events' && (
                  <>
                    <td>{item.event_name}</td>
                    <td>{item.date}</td>
                    <td>{item.time}</td>
                    <td>{item.org_name?.username || item.org_name}</td>
                    <td>₹{item.first_prize_amt}</td>
                    <td>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.event_name)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
                {activeTab === 'guesthouses' && (
                  <>
                    <td>{item.guest_house_name}</td>
                    <td>{item.total_rooms}</td>
                    <td>{item.available_rooms}</td>
                    <td>₹{item.price}</td>
                    <td>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.guest_house_name)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
            {data.length === 0 && (
              <tr><td colSpan="6" className="text-center">No data available</td></tr>
            )}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      <h2 className="text-white mb-4">
        <i className="fas fa-user-shield me-2"></i>
        Admin Dashboard
      </h2>

      {message && (
        <div className="alert alert-info alert-dismissible fade show">
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'students' ? 'active' : ''}`}
            onClick={() => { setActiveTab('students'); setShowForm(false); }}>
            Students
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'participants' ? 'active' : ''}`}
            onClick={() => { setActiveTab('participants'); setShowForm(false); }}>
            Participants
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'organizers' ? 'active' : ''}`}
            onClick={() => { setActiveTab('organizers'); setShowForm(false); }}>
            Organizers
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => { setActiveTab('events'); setShowForm(false); }}>
            Events
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'guesthouses' ? 'active' : ''}`}
            onClick={() => { setActiveTab('guesthouses'); setShowForm(false); }}>
            Guest Houses
          </button>
        </li>
      </ul>

      <div className="mb-3">
        <button className="btn btn-success" onClick={() => setShowForm(!showForm)}>
          <i className="fas fa-plus me-2"></i>
          Add New
        </button>
      </div>

      {renderForm()}
      {renderTable()}
    </div>
  );
};

export default AdminDashboard;
