import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { getSavedUserInterests } from '../utils/onboarding';

export default function Home() {
  const [pins, setPins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState(null);
  const [savedPins, setSavedPins] = useState([]);
  const navigate = useNavigate();
  const user = useMemo(() => JSON.parse(localStorage.getItem('user') || '{}'), []);
  const selectedInterests = useMemo(() => getSavedUserInterests(user), [user]);

  useEffect(() => {
    API.get('/pins')
      .then((res) => setPins(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));

    API.get('/savedpins')
      .then((res) => setSavedPins(res.data.map((pin) => pin.id)))
      .catch(() => {});
  }, []);

  const filteredPins = useMemo(() => {
    if (!selectedInterests.length) {
      return pins;
    }

    const normalized = selectedInterests.map((item) => item.toLowerCase());
    return pins.filter((pin) =>
      normalized.includes(pin.categoryName?.toLowerCase() || '')
    );
  }, [pins, selectedInterests]);

  const handleDownload = async (event, pin) => {
    event.stopPropagation();
    setDownloadingId(pin.id);

    try {
      const response = await fetch(pin.imageUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${pin.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'pixora-pin'}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      window.open(pin.imageUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleSave = async (event, pinId) => {
    event.stopPropagation();

    try {
      if (savedPins.includes(pinId)) {
        await API.delete(`/savedpins/${pinId}`);
        setSavedPins((current) => current.filter((id) => id !== pinId));
      } else {
        await API.post(`/savedpins/${pinId}`);
        setSavedPins((current) => [...current, pinId]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '60vh',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: '4px solid #e60023',
            borderTopColor: 'transparent',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        <style>{'@keyframes spin { to { transform: rotate(360deg); } }'}</style>
        <p style={{ color: '#767676' }}>Loading Pixora...</p>
      </div>
    );
  }

  return (
    <div>
      {selectedInterests.length > 0 && (
        <div
          style={{
            padding: '18px 20px 8px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            alignItems: 'center',
          }}
        >
          <p style={{ fontWeight: '700', color: '#111', marginRight: '4px' }}>
            Your feed:
          </p>
          {selectedInterests.map((interest) => (
            <span
              key={interest}
              style={{
                background: interest === 'Motivation' ? '#e60023' : '#efefef',
                color: interest === 'Motivation' ? '#fff' : '#111',
                borderRadius: '999px',
                padding: '8px 14px',
                fontSize: '13px',
                fontWeight: '700',
              }}
            >
              {interest}
            </span>
          ))}
        </div>
      )}

      <div className="masonry">
        {filteredPins.map((pin) => (
          <div
            key={pin.id}
            className="masonry-item"
            onClick={() => navigate(`/pin/${pin.id}`)}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={pin.imageUrl}
                alt={pin.title}
                style={{ width: '100%', display: 'block', borderRadius: '16px' }}
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${pin.id}/300/400`;
                }}
              />

              <div className="pin-overlay">
                <div
                  className="pin-overlay-top"
                  style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}
                >
                  <button
                    className="btn btn-gray"
                    style={{
                      padding: '8px 14px',
                      fontSize: '13px',
                      background: 'rgba(255,255,255,0.92)',
                    }}
                    onClick={(e) => handleDownload(e, pin)}
                  >
                    {downloadingId === pin.id ? 'Downloading...' : 'Download'}
                  </button>
                  <button
                    className="btn btn-red"
                    style={{ padding: '8px 16px', fontSize: '13px' }}
                    onClick={(e) => handleSave(e, pin.id)}
                  >
                    {savedPins.includes(pin.id) ? 'Saved' : 'Save'}
                  </button>
                </div>
                <div className="pin-overlay-bottom">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer',
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/profile/${pin.userId}`);
                    }}
                  >
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: '#e60023',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: '700',
                        flexShrink: 0,
                      }}
                    >
                      {pin.userName?.charAt(0).toUpperCase()}
                    </div>
                    <span
                      style={{
                        color: 'white',
                        fontSize: '13px',
                        fontWeight: '600',
                        textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                      }}
                    >
                      {pin.userName}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {pin.title && (
              <div style={{ padding: '10px 12px 12px' }}>
                <p
                  style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    color: pin.categoryName === 'Motivation' ? '#e60023' : '#767676',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    marginBottom: '6px',
                  }}
                >
                  {pin.categoryName}
                </p>
                <p
                  style={{
                    fontWeight: '700',
                    fontSize: '13px',
                    color: '#111',
                    lineHeight: '1.3',
                  }}
                >
                  {pin.title}
                </p>
                <p
                  style={{
                    fontSize: '12px',
                    color: '#767676',
                    marginTop: '4px',
                  }}
                >
                  {pin.likesCount} likes
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredPins.length === 0 && (
        <div
          style={{
            textAlign: 'center',
            padding: '80px 20px',
            color: '#767676',
          }}
        >
          <p style={{ fontSize: '64px', marginBottom: '16px' }}>No matches</p>
          <p
            style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#111',
              marginBottom: '8px',
            }}
          >
            No pins found for your interests
          </p>
          <p style={{ marginBottom: '24px' }}>
            Try choosing more interests or create a new pin in this category.
          </p>
          <button className="btn btn-red" onClick={() => navigate('/create')}>
            Create your first pin
          </button>
        </div>
      )}
    </div>
  );
}
