import { Link } from 'react-router-dom';
import '../../styles/theme.css';
import '../../styles/auth.css';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const UserLogin = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post('http://localhost:3000/api/auth/user/login',{
      email,
      password
    },{
      withCredentials : true
    }
  )

    console.log(response.data);

    navigate('/')
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">User Login</h1>
        <div className="register-switch">
          <Link to="/user/register" className="switch-link active">Register as normal user</Link>
          <Link to="/food-partner/register" className="switch-link">Register as food partner</Link>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              name='email'
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
              name='password'
            />
          </div>
          <button type="submit" className="submit-button">
            Login
          </button>
        </form>
        <div className="auth-footer">
          Don't have an account?{' '}
          <Link to="/user/register" className="auth-link">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
