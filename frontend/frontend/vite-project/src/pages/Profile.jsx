import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Profile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [pins, setPins] = useState([]);
  const [savedPins, setSavedPins] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('created');
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const isOwnProfile = currentUser.userId == id;

  useEffect(() => {
    API.get(`/users/${id}`).then(res => setProfile(res.data));
    API.get(`/users/${id}/pins`).then(res => setPins(res.data));
    if (isOwnProfile) {
      API.get('/savedpins')
        .then(res => setSavedPins(res.data))
        .catch(() => setSavedPins([]));
    } else {
      setActiveTab('created');
      setSavedPins([]);
    }
    if (!isOwnProfile) {
      API.get(`/users/follow/check/${id}`)
        .then(res => setIsFollowing(res.data.isFollowing))
        .catch(() => {});
    }
  }, [id, isOwnProfile]);

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await API.delete(`/users/unfollow/${id}`);
        setIsFollowing(false);
        setProfile(p => ({ ...p, totalFollowers: p.totalFollowers - 1 }));
      } else {
        await API.post(`/users/follow/${id}`);
        setIsFollowing(true);
        setProfile(p => ({ ...p, totalFollowers: p.totalFollowers + 1 }));
      }
    } catch { }
  };

  if (!profile) return (
    <div style={{ textAlign: 'center', padding: '60px', color: '#767676' }}>
      Loading...
    </div>
  );

  return (
    <div>
      {/* Profile header */}
      <div style={{ textAlign: 'center', padding: '40px 0' }}>
        <div style={{
          width: '80px', height: '80px', borderRadius: '50%',
          background: '#e60023', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          color: 'white', fontSize: '32px', fontWeight: '700',
          margin: '0 auto 16px'
        }}>
          {profile.name?.charAt(0).toUpperCase()}
        </div>

        <h2 style={{ fontSize: '24px', fontWeight: '700' }}>
          {profile.name}
        </h2>

        {profile.bio && (
          <p style={{ color: '#767676', marginTop: '8px' }}>
            {profile.bio}
          </p>
        )}

        <div style={{
          display: 'flex', justifyContent: 'center',
          gap: '32px', marginTop: '16px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontWeight: '700', fontSize: '18px' }}>
              {profile.totalPins}
            </p>
            <p style={{ color: '#767676', fontSize: '13px' }}>Pins</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontWeight: '700', fontSize: '18px' }}>
              {profile.totalFollowers}
            </p>
            <p style={{ color: '#767676', fontSize: '13px' }}>Followers</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontWeight: '700', fontSize: '18px' }}>
              {profile.totalFollowing}
            </p>
            <p style={{ color: '#767676', fontSize: '13px' }}>Following</p>
          </div>
        </div>

        {!isOwnProfile && (
          <button
            className={isFollowing ? 'btn btn-gray' : 'btn btn-red'}
            style={{ marginTop: '16px' }}
            onClick={handleFollow}
          >
            {isFollowing ? 'Unfollow' : 'Follow'}
          </button>
        )}
      </div>

      {isOwnProfile && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '24px'
        }}>
          <button
            className={activeTab === 'created' ? 'btn btn-red' : 'btn btn-gray'}
            onClick={() => setActiveTab('created')}
          >
            Created
          </button>
          <button
            className={activeTab === 'saved' ? 'btn btn-red' : 'btn btn-gray'}
            onClick={() => setActiveTab('saved')}
          >
            Saved
          </button>
        </div>
      )}

      {/* User pins */}
      <div className="masonry">
        {(activeTab === 'saved' ? savedPins : pins).map(pin => (
          <div
            key={pin.id}
            className="masonry-item card"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(`/pin/${pin.id}`)}
          >
            <img
              src={pin.imageUrl}
              alt={pin.title}
              style={{ width: '100%', display: 'block' }}
              onError={e => e.target.src = 'https://via.placeholder.com/300'}
            />
            <div style={{ padding: '10px' }}>
              <p style={{ fontWeight: '600', fontSize: '14px' }}>{pin.title}</p>
            </div>
          </div>
        ))}
      </div>

      {activeTab === 'saved' && savedPins.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px 20px', color: '#767676' }}>
          <p style={{ fontWeight: '700', color: '#111', marginBottom: '8px' }}>
            No saved photos yet
          </p>
          <p>Home se kisi photo par Save dabao, woh yahan dikhegi.</p>
        </div>
      )}
    </div>
  );
}
