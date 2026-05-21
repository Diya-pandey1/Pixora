import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { hasCompletedOnboarding } from '../utils/onboarding';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    bio: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError('Name, email, and password are required.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await API.post('/auth/register', form);
      const token = response.data?.token || response.data?.jwt || response.data?.accessToken;
      const user = response.data?.user || response.data;

      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user || {}));
        navigate(hasCompletedOnboarding(user) ? '/' : '/interests');
        return;
      }

      navigate('/login', {
        state: { success: 'Account created successfully. Please login with your email and password.' },
      });
    } catch (error) {
      const message = error?.response?.data || error?.message || 'Registration failed. Please try again with different details.';
      setError(typeof message === 'string' ? message : 'Registration failed. Please try again with different details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '460px', margin: '60px auto', padding: '0 16px' }}>
      <div className="card" style={{ padding: '32px' }}>
        <h2 style={{ fontSize: '30px', marginBottom: '10px' }}>Create account</h2>
        <p style={{ color: '#767676', marginBottom: '24px' }}>
          Start collecting ideas and publishing your own pins.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
          <input
            name="name"
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          <textarea
            name="bio"
            placeholder="Short bio"
            rows={3}
            value={form.bio}
            onChange={handleChange}
          />
          {error ? <p style={{ color: '#e60023', fontSize: '14px' }}>{error}</p> : null}
          <button className="btn btn-red" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p style={{ color: '#767676', marginTop: '18px', fontSize: '14px' }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
