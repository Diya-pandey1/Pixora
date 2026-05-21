import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { hasCompletedOnboarding } from '../utils/onboarding';

export default function Login() {
  const location = useLocation();
  const successMessage = location.state?.success || '';

  useEffect(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('pixoraSession');
  }, []);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const previewCards = [
    {
      title: 'Dream board ideas',
      image:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    },
    {
      title: 'Motivation daily',
      image:
        'https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=900&q=80',
    },
    {
      title: 'Creative shots',
      image:
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email.trim()) || !form.password.trim()) {
      setError('Please enter a valid email and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await API.post('/auth/login', form);
      const token = response.data?.token || response.data?.jwt || response.data?.accessToken;
      const user = response.data?.user || response.data;

      if (!token) {
        throw new Error('Missing token');
      }

      sessionStorage.setItem('pixoraSession', 'true');
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user || {}));
      navigate(hasCompletedOnboarding(user) ? '/' : '/interests');
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      sessionStorage.removeItem('pixoraSession');
      const message = error?.response?.data || error?.message || 'Login failed. Please use a valid email and numeric password.';
      setError(typeof message === 'string' ? message : 'Login failed. Please use a valid email and numeric password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '32px 16px',
        background:
          'radial-gradient(circle at top left, #ffe8d6 0%, #f7c9aa 34%, #f2dfd2 100%)',
      }}
    >
      <div
        className="card"
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(300px, 1.1fr) minmax(320px, 0.9fr)',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(65, 32, 12, 0.12)',
        }}
      >
        <div
          style={{
            padding: '48px 40px',
            background:
              'linear-gradient(160deg, #fff4eb 0%, #ffd9be 52%, #f3cdb7 100%)',
          }}
        >
          <p
            style={{
              color: '#e60023',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            Welcome to Pixora
          </p>
          <h1
            style={{
              fontSize: '52px',
              lineHeight: 0.98,
              marginBottom: '16px',
              color: '#1a120d',
              fontWeight: 900,
            }}
          >
            Save ideas that feel
            <br />
            like you.
          </h1>
          <p style={{ color: '#4c3b31', fontSize: '17px', maxWidth: '460px', marginBottom: '28px', lineHeight: 1.55 }}>
            Explore travel, fashion, motivation, photography, and more real inspiration feeds in one place.
          </p>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
            {['Real photos', 'Personalized feed', 'Fresh ideas daily'].map((item) => (
              <span
                key={item}
                style={{
                  padding: '10px 14px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.7)',
                  border: '1px solid #dcbda7',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#2a1d16',
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '14px',
            }}
          >
            {previewCards.map((card, index) => (
              <div
                key={card.title}
                style={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  background: '#fff',
                  boxShadow: '0 18px 34px rgba(62, 35, 16, 0.18)',
                  transform: index === 1 ? 'translateY(20px)' : 'none',
                }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
                />
                <div style={{ padding: '12px' }}>
                  <p style={{ fontSize: '14px', fontWeight: 800, color: '#1a120d' }}>{card.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: '48px 36px', background: '#fffaf7' }}>
          <h2 style={{ fontSize: '38px', marginBottom: '10px', color: '#1a120d', fontWeight: 900 }}>Welcome back</h2>
          <p style={{ color: '#5f5147', marginBottom: '24px', fontSize: '17px', lineHeight: 1.5 }}>
            Sign in to browse, save, and create your next favorite collection.
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              style={{
                background: '#ffffff',
                border: '2px solid #e6cab7',
                boxShadow: '0 6px 14px rgba(87, 48, 20, 0.06)',
              }}
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              style={{
                background: '#ffffff',
                border: '2px solid #e6cab7',
                boxShadow: '0 6px 14px rgba(87, 48, 20, 0.06)',
              }}
            />
            {successMessage ? (
              <p style={{ color: '#1a8a33', fontSize: '14px' }}>{successMessage}</p>
            ) : null}
            {error ? <p style={{ color: '#e60023', fontSize: '14px' }}>{error}</p> : null}
            <button
              className="btn btn-red"
              type="submit"
              disabled={loading}
              style={{
                height: '52px',
                fontSize: '17px',
                fontWeight: 800,
                boxShadow: '0 14px 28px rgba(230, 0, 35, 0.28)',
              }}
            >
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <div
            style={{
              marginTop: '24px',
              padding: '18px',
              borderRadius: '18px',
              background: '#fff0e6',
              border: '1px solid #efcdb5',
            }}
          >
            <p style={{ fontWeight: 800, marginBottom: '6px', color: '#1a120d' }}>What happens next?</p>
            <p style={{ color: '#5f5147', fontSize: '14px', lineHeight: 1.5 }}>
              After login, you can choose your interests and your home feed will be personalized around them.
            </p>
          </div>

          <p style={{ color: '#767676', marginTop: '18px', fontSize: '14px' }}>
            New here? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
