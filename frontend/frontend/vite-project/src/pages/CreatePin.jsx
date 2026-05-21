import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const SAMPLE_IMAGES = {
  Photography: [
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&auto=format&fit=crop',
  ],
  Travel: [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&auto=format&fit=crop',
  ],
  Fashion: [
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&auto=format&fit=crop',
  ],
  Food: [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&auto=format&fit=crop',
  ],
  Art: [
    'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=900&auto=format&fit=crop',
  ],
  Gaming: [
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=900&auto=format&fit=crop',
  ],
  Technology: [
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&auto=format&fit=crop',
  ],
  Fitness: [
    'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&auto=format&fit=crop',
  ],
  Nature: [
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1439853949212-36589f9f6368?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900&auto=format&fit=crop',
  ],
  DIY: [
    'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505798577917-a65157d3320a?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513467655676-561b7d489a88?w=900&auto=format&fit=crop',
  ],
  Music: [
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&auto=format&fit=crop',
  ],
  Design: [
    'https://images.unsplash.com/photo-1494526585095-c41746248156?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&auto=format&fit=crop',
  ],
  Motivation: [
    'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=900&auto=format&fit=crop',
  ],
};

export default function CreatePin() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    imageUrl: '',
    categoryId: '',
  });
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [previewBroken, setPreviewBroken] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/search/categories')
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, []);

  const selectedCategory = useMemo(
    () => categories.find((item) => String(item.id) === String(form.categoryId)),
    [categories, form.categoryId]
  );

  const sampleImages = useMemo(() => {
    if (!selectedCategory) {
      return [];
    }
    return SAMPLE_IMAGES[selectedCategory.name] || [];
  }, [selectedCategory]);

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleCreate = async () => {
    if (!form.title || !form.imageUrl || !form.categoryId) {
      setError('Please fill all required fields.');
      return;
    }

    try {
      await API.post('/pins', form);
      navigate('/');
    } catch {
      setError('Failed to create pin. Try again.');
    }
  };

  return (
    <div
      style={{
        maxWidth: '1180px',
        margin: '0 auto',
        padding: '12px 8px 40px',
      }}
    >
      <div style={{ marginBottom: '24px' }}>
        <p
          style={{
            fontSize: '12px',
            fontWeight: '800',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#e60023',
            marginBottom: '10px',
          }}
        >
          Publish to Pixora
        </p>
        <h2 style={{ fontSize: '38px', fontWeight: '900', marginBottom: '10px' }}>
          Create a pin that looks ready to save
        </h2>
        <p style={{ color: '#6b625c', fontSize: '16px', maxWidth: '720px' }}>
          Pick a category, preview the image, and publish a pin that fits your feed.
        </p>
      </div>

      {error ? (
        <p style={{ color: '#e60023', marginBottom: '16px', fontSize: '14px' }}>{error}</p>
      ) : null}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 0.95fr) minmax(360px, 1.05fr)',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        <div
          className="card"
          style={{
            padding: '24px',
            background: 'linear-gradient(180deg, #fff9f5 0%, #fff 100%)',
            borderRadius: '28px',
            boxShadow: '0 20px 40px rgba(64, 33, 12, 0.08)',
          }}
        >
          <p style={{ fontSize: '14px', fontWeight: '800', marginBottom: '18px' }}>
            Live preview
          </p>

          <div
            style={{
              borderRadius: '26px',
              overflow: 'hidden',
              background: '#f1ebe6',
              boxShadow: '0 18px 36px rgba(45, 29, 17, 0.12)',
            }}
          >
            {form.imageUrl && !previewBroken ? (
              <img
                src={form.imageUrl}
                alt="Pin preview"
                style={{
                  width: '100%',
                  minHeight: '420px',
                  maxHeight: '560px',
                  objectFit: 'cover',
                  display: 'block',
                }}
                onError={() => setPreviewBroken(true)}
              />
            ) : (
              <div
                style={{
                  minHeight: '420px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '32px',
                  textAlign: 'center',
                  color: '#776d66',
                  background:
                    'linear-gradient(145deg, #f6efe8 0%, #ece3db 100%)',
                }}
              >
                <p style={{ fontSize: '20px', fontWeight: '800', color: '#2d241f', marginBottom: '10px' }}>
                  Your pin preview will appear here
                </p>
                <p style={{ maxWidth: '260px', lineHeight: 1.6 }}>
                  Add an image URL or choose one of the quick sample images below.
                </p>
              </div>
            )}

            <div style={{ padding: '18px 18px 20px', background: '#fff' }}>
              <p style={{ fontSize: '12px', fontWeight: '800', color: '#767676', marginBottom: '6px', textTransform: 'uppercase' }}>
                {selectedCategory?.name || 'Category'}
              </p>
              <p style={{ fontSize: '22px', fontWeight: '800', marginBottom: '8px', color: '#111' }}>
                {form.title || 'Untitled pin'}
              </p>
              <p style={{ color: '#6f655e', fontSize: '14px', lineHeight: 1.55 }}>
                {form.description || 'Add a short description to help people understand what this pin is about.'}
              </p>
            </div>
          </div>
        </div>

        <div
          className="card"
          style={{
            padding: '28px',
            background: '#fff',
            borderRadius: '28px',
            boxShadow: '0 20px 40px rgba(64, 33, 12, 0.08)',
            display: 'grid',
            gap: '18px',
          }}
        >
          <div>
            <label style={{ fontSize: '13px', fontWeight: '700', color: '#625a54' }}>
              Category *
            </label>
            <select
              value={form.categoryId}
              onChange={(e) => handleChange('categoryId', e.target.value)}
              style={{ marginTop: '8px', height: '50px' }}
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '13px', fontWeight: '700', color: '#625a54' }}>
              Image URL *
            </label>
            <input
              placeholder="Paste image URL here"
              value={form.imageUrl}
              onChange={(e) => {
                setPreviewBroken(false);
                handleChange('imageUrl', e.target.value);
              }}
              style={{ marginTop: '8px', height: '50px' }}
            />
          </div>

          {sampleImages.length > 0 && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
                <p style={{ fontSize: '13px', fontWeight: '700', color: '#625a54' }}>
                  Quick image picks
                </p>
                <p style={{ fontSize: '12px', color: '#8b8077' }}>
                  Suggested for {selectedCategory?.name}
                </p>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '10px',
                }}
              >
                {sampleImages.map((image) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => {
                      setPreviewBroken(false);
                      handleChange('imageUrl', image);
                    }}
                    style={{
                      border: form.imageUrl === image ? '3px solid #e60023' : '2px solid #eadfd7',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      padding: 0,
                      background: '#fff',
                      cursor: 'pointer',
                      boxShadow: form.imageUrl === image
                        ? '0 14px 24px rgba(230, 0, 35, 0.14)'
                        : '0 10px 18px rgba(39, 28, 20, 0.08)',
                    }}
                  >
                    <img
                      src={image}
                      alt="Sample pin"
                      style={{
                        width: '100%',
                        height: '120px',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label style={{ fontSize: '13px', fontWeight: '700', color: '#625a54' }}>
              Title *
            </label>
            <input
              placeholder="Add a title"
              value={form.title}
              onChange={(e) => handleChange('title', e.target.value)}
              style={{ marginTop: '8px', height: '50px' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '13px', fontWeight: '700', color: '#625a54' }}>
              Description
            </label>
            <textarea
              placeholder="Tell people what makes this pin worth saving"
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={4}
              style={{ marginTop: '8px', resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              className="btn btn-gray"
              type="button"
              onClick={() => navigate('/')}
              style={{ minWidth: '140px', height: '48px' }}
            >
              Cancel
            </button>
            <button
              className="btn btn-red"
              type="button"
              onClick={handleCreate}
              style={{
                minWidth: '180px',
                height: '48px',
                fontSize: '15px',
                fontWeight: '800',
                boxShadow: '0 14px 24px rgba(230, 0, 35, 0.22)',
              }}
            >
              Publish Pin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
