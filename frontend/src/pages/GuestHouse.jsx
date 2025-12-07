import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { participantAPI } from '../utils/api';
import { useNavigate } from 'react-router-dom';

const GuestHouse = () => {
  const { user } = useAuth();
  const [guestHouses, setGuestHouses] = useState([]);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadGuestHouses();
  }, []);

  const loadGuestHouses = async () => {
    try {
      const response = await participantAPI.getGuestHouses(true);
      setGuestHouses(response.data);
    } catch (error) {
      console.error('Failed to load guest houses', error);
    }
  };

  const handleBookRoom = async (guestHouseName) => {
    try {
      await participantAPI.bookRoom({
        username: user.username,
        guest_house_name: guestHouseName
      });
      setMessage('Room booked successfully!');
      setTimeout(() => navigate('/profile'), 2000);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to book room');
    }
  };

  return (
    <div className="dashboard-container">
      <h2 className="text-white mb-4">
        <i className="fas fa-hotel me-2"></i>
        Guest House Booking
      </h2>

      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
          {message}
        </div>
      )}

      <div className="row">
        {guestHouses.map((house) => (
          <div key={house.guest_house_name} className="col-md-6 mb-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{house.guest_house_name}</h5>
                <div className="mb-2">
                  <strong>Total Rooms:</strong> {house.total_rooms}
                </div>
                <div className="mb-2">
                  <strong>Available Rooms:</strong> {house.available_rooms}
                </div>
                <div className="mb-3">
                  <strong>Price:</strong> ₹{house.price} per night
                </div>
                <button
                  className="btn btn-success"
                  onClick={() => handleBookRoom(house.guest_house_name)}
                  disabled={house.available_rooms <= 0}
                >
                  {house.available_rooms > 0 ? 'Book Now' : 'Sold Out'}
                </button>
              </div>
            </div>
          </div>
        ))}
        {guestHouses.length === 0 && (
          <div className="col-12">
            <div className="alert alert-info">
              No guest houses available at the moment
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuestHouse;
