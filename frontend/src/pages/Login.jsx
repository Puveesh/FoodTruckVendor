import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginApi } from '../api';
import LoginForm from '../components/auth/LoginForm';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Username is required.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }

    setLoading(true);
    try {
      const response = await loginApi({
        username: username.trim(),
        password: password,
      });

      const token = response.token || response;
      const resUser = response.username || username.trim();
      const resRole = response.role || 'VENDOR';

      onLogin(token, resUser, resRole);

      const cleanRole = (resRole || '').toUpperCase().replace('ROLE_', '');
      switch (cleanRole) {
        case 'VENDOR': navigate('/vendor'); break;
        case 'ADMIN': navigate('/admin'); break;
        case 'REVIEWER': navigate('/reviewer'); break;
        case 'INSPECTOR': navigate('/inspector'); break;
        case 'SUPER_ADMIN': navigate('/superadmin'); break;
        default: navigate('/'); break;
      }
    } catch (err) {
      let msg = 'Invalid username or password.';
      if (err.response && err.response.data) {
        msg = typeof err.response.data === 'string' ? err.response.data : err.response.data.message || msg;
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container auth-page">
      <LoginForm
        username={username}
        password={password}
        showPassword={showPassword}
        loading={loading}
        error={error}
        onSubmit={handleSubmit}
        onUsernameChange={(e) => setUsername(e.target.value)}
        onPasswordChange={(e) => setPassword(e.target.value)}
        onTogglePassword={() => setShowPassword(!showPassword)}
      />
    </div>
  );
};

export default Login;
