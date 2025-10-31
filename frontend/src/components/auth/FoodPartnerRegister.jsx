import { Link } from 'react-router-dom';
import '../../styles/theme.css';
import '../../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerRegister = () => {

   const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const restaurantName = e.target.restaurantName.value.trim();
    const ownerName = e.target.ownerName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;
    const phoneNumber = e.target.phoneNumber.value;

     if (!fullName || !email || !password || !confirmPassword) {
      alert('Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    const response = await axios.post('http://localhost:3000/api/auth/food-partner/register', {
      restaurantName,
      ownerName,
      phoneNumber,
      email,
      password,
      confirmPassword
    }, {
      withCredentials : true
    });

    navigate('/create-food')
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Food Partner Registration</h1>
        <div className="register-switch">
          <Link to="/user/register" className="switch-link">Register as normal user</Link>
          <Link to="/food-partner/register" className="switch-link active">Register as food partner</Link>
        </div>
        <form className="auth-form">
          <div className="form-group">
            <label className="form-label">Restaurant Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter restaurant name"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Owner Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter owner name"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter business email"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              className="form-input"
              placeholder="Enter contact number"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Create a password"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Confirm your password"
            />
          </div>
          <button type="submit" className="submit-button">
            Register as Food Partner
          </button>
        </form>
        <div className="auth-footer">
          Already a food partner?{' '}
          <Link to="/food-partner/login" className="auth-link">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;
