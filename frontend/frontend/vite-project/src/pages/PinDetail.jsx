import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function PinDetail() {
  const { id } = useParams();
  const [pin, setPin] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState('');
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/pins/${id}`).then(res => setPin(res.data));
    API.get(`/comments/pin/${id}`).then(res => setComments(res.data));
    API.get(`/likes/check/${id}`)
      .then(res => setLiked(res.data.liked))
      .catch(() => {});
    API.get(`/savedpins/check/${id}`)
      .then(res => setSaved(res.data.saved))
      .catch(() => {});
  }, [id]);

  const handleLike = async () => {
    try {
      if (liked) {
        await API.delete(`/likes/${id}`);
        setLiked(false);
        setPin(p => ({ ...p, likesCount: p.likesCount - 1 }));
      } else {
        await API.post(`/likes/${id}`);
        setLiked(true);
        setPin(p => ({ ...p, likesCount: p.likesCount + 1 }));
      }
    } catch { }
  };

  const handleSave = async () => {
    try {
      if (saved) {
        await API.delete(`/savedpins/${id}`);
        setSaved(false);
      } else {
        await API.post(`/savedpins/${id}`);
        setSaved(true);
      }
    } catch { }
  };

  const handleComment = async () => {
    if (!comment.trim()) return;
    try {
      await API.post(`/comments/pin/${id}`, JSON.stringify(comment), {
        headers: { 'Content-Type': 'application/json' }
      });
      setComment('');
      const res = await API.get(`/comments/pin/${id}`);
      setComments(res.data);
    } catch { }
  };

  if (!pin) return (
    <div style={{ textAlign: 'center', padding: '60px', color: '#767676' }}>
      Loading...
    </div>
  );

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{
        background: 'white', borderRadius: '32px',
        overflow: 'hidden', display: 'flex',
        minHeight: '500px'
      }}>
        {/* Left - Image */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <img
            src={pin.imageUrl}
            alt={pin.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => e.target.src = 'https://via.placeholder.com/400'}
          />
        </div>

        {/* Right - Details */}
        <div style={{
          flex: 1, padding: '32px',
          display: 'flex', flexDirection: 'column', gap: '16px'
        }}>
          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className={saved ? 'btn btn-gray' : 'btn btn-red'}
              onClick={handleSave}
            >
              {saved ? 'Saved ✓' : 'Save'}
            </button>
            <button
              className="btn btn-gray"
              onClick={handleLike}
              style={{ color: liked ? '#e60023' : '#111' }}
            >
              {liked ? '❤️' : '🤍'} {pin.likesCount}
            </button>
          </div>

          {/* Pin info */}
          <h2 style={{ fontSize: '22px', fontWeight: '700' }}>{pin.title}</h2>
          {pin.description && (
            <p style={{ color: '#767676', lineHeight: '1.6' }}>
              {pin.description}
            </p>
          )}

          {/* Author */}
          <div
            style={{
              display: 'flex', alignItems: 'center',
              gap: '10px', cursor: 'pointer'
            }}
            onClick={() => navigate(`/profile/${pin.userId}`)}
          >
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%',
              background: '#e60023', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: '700'
            }}>
              {pin.userName?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={{ fontWeight: '600' }}>{pin.userName}</p>
              <p style={{ fontSize: '13px', color: '#767676' }}>
                {pin.categoryName}
              </p>
            </div>
          </div>

          {/* Comments */}
          <div style={{ flex: 1, overflowY: 'auto', maxHeight: '200px' }}>
            <h4 style={{ marginBottom: '12px', fontWeight: '600' }}>
              Comments ({comments.length})
            </h4>
            {comments.map((c, i) => (
              <div key={i} style={{
                display: 'flex', gap: '10px', marginBottom: '12px'
              }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: '#767676', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: '12px', fontWeight: '700',
                  flexShrink: 0
                }}>
                  {c.userName?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p style={{ fontWeight: '600', fontSize: '13px' }}>
                    {c.userName}
                  </p>
                  <p style={{ fontSize: '14px', color: '#444' }}>{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Add comment */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              placeholder="Add a comment..."
              value={comment}
              onChange={e => setComment(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleComment()}
            />
            <button className="btn btn-red" onClick={handleComment}>
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
