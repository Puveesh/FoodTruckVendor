import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerApi } from '../api';
import RegisterForm from '../components/auth/RegisterForm';

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'VENDOR',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!formData.username.trim()) {
      setError('Username is required.');
      return;
    }
    if (!formData.email.trim()) {
      setError('Email is required.');
      return;
    }
    if (!formData.password) {
      setError('Password is required.');
      return;
    }

    setLoading(true);
    try {
      const response = await registerApi({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role,
      });

      setSuccessMsg(
        typeof response === 'string' ? response : 'Registration successful! Redirecting to login...'
      );
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      let msg = 'Registration failed. Please try again.';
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
      <RegisterForm
        formData={formData}
        showPassword={showPassword}
        loading={loading}
        error={error}
        successMsg={successMsg}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onTogglePassword={() => setShowPassword(!showPassword)}
      />
    </div>
  );
};

export default Register;
