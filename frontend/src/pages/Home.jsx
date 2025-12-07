import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="hero-section">
      <div className="container text-center">
        <h1>UNIVERSITY CULTURAL FESTIVAL</h1>
        <h2>Management System</h2>
        <p className="lead mb-4">Welcome to RS4 Festival Management System</p>
        {!user && (
          <div className="mt-4">
            <Link to="/register" className="btn btn-success btn-lg me-3">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-dark btn-lg">
              Login
            </Link>
          </div>
        )}
        {user && (
          <div className="mt-4">
            <Link to={`/${user.role}`} className="btn btn-success btn-lg">
              Go to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
