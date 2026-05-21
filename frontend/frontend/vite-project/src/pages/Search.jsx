import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Search() {
  const [query, setQuery] = useState('');
  const [pins, setPins] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/search/categories')
      .then(res => setCategories(res.data))
      .catch(() => {});
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    try {
      const res = await API.get(`/search?q=${query}`);
      setPins(res.data.pins);
      setUsers(res.data.users);
      setSearched(true);
    } catch { }
  };

  const handleCategory = async (categoryId) => {
    try {
      const res = await API.get(`/pins/category/${categoryId}`);
      setPins(res.data);
      setUsers([]);
      setSearched(true);
    } catch { }
  };

  return (
    <div>
      {/* Search bar */}
      <div style={{
        display: 'flex', gap: '12px',
        maxWidth: '600px', margin: '0 auto 32px'
      }}>
        <input
          placeholder="Search pins, people..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
        />
        <button className="btn btn-red" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Categories */}
      {!searched && (
        <div>
          <h3 style={{ marginBottom: '16px', fontWeight: '700' }}>
            Browse Categories
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {categories.map(c => (
              <button
                key={c.id}
                className="btn btn-gray"
                onClick={() => handleCategory(c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Search Results */}
      {searched && (
        <div>
          {users.length > 0 && (
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ marginBottom: '16px', fontWeight: '700' }}>
                People
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {users.map(u => (
                  <div
                    key={u.id}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      background: 'white', padding: '12px 16px',
                      borderRadius: '50px', cursor: 'pointer'
                    }}
                    onClick={() => navigate(`/profile/${u.id}`)}
                  >
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      background: '#e60023', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontWeight: '700'
                    }}>
                      {u.name?.charAt(0).toUpperCase()}
                    </div>
                    <span style={{ fontWeight: '600' }}>{u.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <h3 style={{ marginBottom: '16px', fontWeight: '700' }}>
            Pins ({pins.length})
          </h3>
          <div className="masonry">
            {pins.map(pin => (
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
                  <p style={{ fontWeight: '600', fontSize: '14px' }}>
                    {pin.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {pins.length === 0 && (
            <p style={{ color: '#767676', textAlign: 'center', padding: '40px' }}>
              No pins found for "{query}"
            </p>
          )}
        </div>
      )}
    </div>
  );
}