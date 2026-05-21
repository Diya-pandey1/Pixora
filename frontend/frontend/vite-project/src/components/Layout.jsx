import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [search, setSearch] = useState('');

  const logout = () => {
    sessionStorage.removeItem('pixoraSession');
    localStorage.clear();
    navigate('/login');
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      navigate(`/search?q=${search}`);
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '10px 20px', background: 'white',
        borderBottom: '1px solid #e0d8d0',
        position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
      }}>

        {/* Logo */}
        <NavLink to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: '#e60023', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: '800', fontSize: '18px'
          }}>P</div>
        </NavLink>

        {/* Home button */}
        <NavLink to="/" end style={({ isActive }) => ({
          textDecoration: 'none', fontWeight: '700',
          color: isActive ? '#111' : '#767676',
          background: isActive ? '#efefef' : 'transparent',
          padding: '10px 16px', borderRadius: '24px',
          fontSize: '15px', flexShrink: 0
        })}>Home</NavLink>

        {/* Search bar */}
        <div style={{
          flex: 1, position: 'relative', maxWidth: '600px'
        }}>
          <span style={{
            position: 'absolute', left: '14px', top: '50%',
            transform: 'translateY(-50%)', fontSize: '16px'
          }}>🔍</span>
          <input
            placeholder="Search Pixora..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            style={{
              paddingLeft: '40px', borderRadius: '24px',
              background: '#f0ebe3', border: '2px solid transparent',
              fontSize: '14px', height: '44px'
            }}
          />
        </div>

        {/* Create button */}
        <NavLink to="/create" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <button className="btn btn-red" style={{ padding: '10px 20px' }}>
            + Create
          </button>
        </NavLink>

        {/* Profile avatar */}
        <NavLink
          to={`/profile/${user.userId}`}
          style={{ textDecoration: 'none', flexShrink: 0 }}
        >
          <div style={{
            width: '38px', height: '38px', borderRadius: '50%',
            background: '#e60023', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: '800', fontSize: '16px',
            cursor: 'pointer', border: '2px solid #fff',
            boxShadow: '0 0 0 2px #e60023'
          }}>
            {user.name?.charAt(0).toUpperCase()}
          </div>
        </NavLink>

        {/* Logout */}
        <button
          className="btn btn-gray"
          onClick={logout}
          style={{ flexShrink: 0, fontSize: '13px', padding: '8px 14px' }}
        >
          Logout
        </button>
      </nav>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}
