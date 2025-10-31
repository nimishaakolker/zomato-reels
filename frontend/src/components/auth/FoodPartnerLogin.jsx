import { Link } from 'react-router-dom';
import '../../styles/theme.css';
import '../../styles/auth.css';

const FoodPartnerLogin = () => {
  
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Food Partner Login</h1>
        <div className="register-switch">
          <Link to="/user/register" className="switch-link">Register as normal user</Link>
          <Link to="/food-partner/register" className="switch-link active">Register as food partner</Link>
        </div>
        <form className="auth-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="submit-button">
            Login
          </button>
        </form>
        <div className="auth-footer">
          Want to become a food partner?{' '}
          <Link to="/food-partner/register" className="auth-link">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;
