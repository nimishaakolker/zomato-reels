import { Link } from 'react-router-dom';
import '../../styles/theme.css';
import '../../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {
  const naivgate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullName = e.target.fullName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    // basic client-side validation
    if (!fullName || !email || !password || !confirmPassword) {
      alert('Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/api/auth/user/register', {
        fullName,
        email,
        password,
        confirmPassword,
      },{
        withCredentials : true
      });
      // handle success (inform user or redirect)
      alert(response?.data?.message || 'Registration successful');

      console.log(response.data);

      naivgate("/")
      // optionally: window.location.href = '/user/login';
    } catch (error) {
      console.error('Registration error:', error);
      const msg = error?.response?.data?.message || error?.message || 'Registration failed';
      alert(msg);
    }


  }
  
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">User Registration</h1>
        <div className="register-switch">
          <Link to="/user/register" className="switch-link active">Register as normal user</Link>
          <Link to="/food-partner/register" className="switch-link">Register as food partner</Link>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="fullName"
              className="form-input"
              placeholder="Enter your full name"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="Create a password"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-input"
              placeholder="Confirm your password"
            />
          </div>
          <button type="submit" className="submit-button">
            Register
          </button>
        </form>
        <div className="auth-footer">
          Already have an account?{' '}
          <Link to="/user/login" className="auth-link">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
