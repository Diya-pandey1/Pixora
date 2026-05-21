import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getSavedUserInterests,
  markOnboardingComplete,
  saveUserInterests,
} from '../utils/onboarding';

const INTEREST_OPTIONS = [
  {
    name: 'Photography',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    height: 320,
  },
  {
    name: 'Travel',
    image:
      'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=900&q=80',
    height: 360,
  },
  {
    name: 'Fashion',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    height: 340,
  },
  {
    name: 'Food',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    height: 280,
  },
  {
    name: 'Art',
    image:
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80',
    height: 370,
  },
  {
    name: 'Gaming',
    image:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
    height: 300,
  },
  {
    name: 'Technology',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
    height: 340,
  },
  {
    name: 'Fitness',
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
    height: 310,
  },
  {
    name: 'Nature',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
    height: 360,
  },
  {
    name: 'DIY',
    image:
      'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80',
    height: 290,
  },
  {
    name: 'Music',
    image:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80',
    height: 350,
  },
  {
    name: 'Design',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
    height: 300,
  },
  {
    name: 'Motivation',
    image:
      'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=900&q=80',
    height: 320,
  },
];

export default function Interests() {
  const navigate = useNavigate();
  const user = useMemo(() => JSON.parse(localStorage.getItem('user') || '{}'), []);
  const savedInterests = useMemo(() => {
    return getSavedUserInterests(user);
  }, [user]);
  const [selected, setSelected] = useState(savedInterests);
  const [downloading, setDownloading] = useState('');

  const toggleInterest = (interest) => {
    setSelected((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  };

  const completeOnboarding = (interests) => {
    saveUserInterests(user, interests);
    markOnboardingComplete(user);
    navigate('/');
  };

  const handleContinue = () => {
    completeOnboarding(selected);
  };

  const handleSkip = () => {
    completeOnboarding([]);
  };

  const handleDownload = async (event, interest) => {
    event.stopPropagation();
    setDownloading(interest.name);

    try {
      const response = await fetch(interest.image);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${interest.name.toLowerCase()}-pixora.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      window.open(interest.image, '_blank', 'noopener,noreferrer');
    } finally {
      setDownloading('');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        background:
          'linear-gradient(135deg, #fdf6ec 0%, #f7e4d8 45%, #fbeee6 100%)',
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '1120px',
          padding: '36px',
          borderRadius: '28px',
          boxShadow: '0 30px 80px rgba(86, 55, 34, 0.14)',
        }}
      >
        <p
          style={{
            color: '#e60023',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontSize: '12px',
            marginBottom: '10px',
          }}
        >
          Personalize your feed
        </p>
        <h1 style={{ fontSize: '36px', marginBottom: '12px', color: '#111' }}>
          Choose your interests first
        </h1>

        <div
          style={{
            columns: '4 220px',
            columnGap: '18px',
            marginBottom: '28px',
          }}
        >
          {INTEREST_OPTIONS.map((interest) => {
            const isSelected = selected.includes(interest.name);

            return (
              <button
                key={interest.name}
                type="button"
                onClick={() => toggleInterest(interest.name)}
                style={{
                  position: 'relative',
                  width: '100%',
                  height: `${interest.height}px`,
                  marginBottom: '18px',
                  borderRadius: '22px',
                  border: isSelected ? '3px solid #e60023' : 'none',
                  overflow: 'hidden',
                  padding: 0,
                  cursor: 'pointer',
                  display: 'block',
                  breakInside: 'avoid',
                  backgroundColor: '#f3ebe5',
                  boxShadow: isSelected
                    ? '0 20px 36px rgba(230, 0, 35, 0.16)'
                    : '0 12px 28px rgba(27, 18, 13, 0.14)',
                  transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
                }}
              >
                <div
                  style={{
                    height: `${interest.height - 74}px`,
                    position: 'relative',
                  }}
                >
                  <img
                    src={interest.image}
                    alt={interest.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      right: '12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <div
                      onClick={(event) => handleDownload(event, interest)}
                      style={{
                        border: 'none',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.92)',
                        color: '#111',
                        padding: '7px 11px',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
                      }}
                    >
                      {downloading === interest.name ? 'Downloading...' : 'Download'}
                    </div>
                    <span
                      style={{
                        padding: '7px 11px',
                        borderRadius: '999px',
                        background: isSelected ? '#e60023' : 'rgba(255,255,255,0.92)',
                        color: isSelected ? '#fff' : '#111',
                        fontSize: '12px',
                        fontWeight: 700,
                        boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
                      }}
                    >
                      {isSelected ? 'Selected' : 'Pick'}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 16px',
                    minHeight: '74px',
                    background: '#fff',
                    color: '#111',
                    textAlign: 'left',
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: '22px',
                        fontWeight: 800,
                        lineHeight: 1.05,
                        marginBottom: '4px',
                      }}
                    >
                      {interest.name}
                    </p>
                    <p
                      style={{
                        fontSize: '13px',
                        color: '#767676',
                      }}
                    >
                      Real photo collection
                    </p>
                  </div>
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: isSelected ? '#e60023' : '#ddd5cf',
                      flexShrink: 0,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <p style={{ color: '#767676', fontSize: '14px', margin: 0 }}>
            {selected.length > 0
              ? `${selected.length} interests selected`
              : 'You can continue without selecting anything'}
          </p>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-gray" type="button" onClick={handleSkip}>
              Skip for now
            </button>
            <button className="btn btn-red" type="button" onClick={handleContinue}>
              Continue to home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
