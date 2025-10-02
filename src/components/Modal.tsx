import React, { useEffect, useState } from 'react';
import { fetchPhotoStatistics } from '../api/unsplash';


const overlayStyle: React.CSSProperties = {
  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.8)', display: 'flex',
  justifyContent: 'center', alignItems: 'center', zIndex: 1000,
};
const contentStyle: React.CSSProperties = {
  position: 'relative', backgroundColor: 'white', padding: '20px',
  borderRadius: '8px', maxWidth: '90vw', maxHeight: '90vh',
  display: 'flex', flexDirection: 'column',
};
const imageStyle: React.CSSProperties = {
  display: 'block',
  maxWidth: '100%',
  maxHeight: 'calc(85vh - 80px)',
  objectFit: 'contain',
};
const closeButtonStyle: React.CSSProperties = {
  position: 'absolute', top: '15px', right: '15px', background: 'none',
  border: 'none', fontSize: '2.5rem', color: '#555', cursor: 'pointer', lineHeight: '1',
};
const statsStyle: React.CSSProperties = {
  display: 'flex', justifyContent: 'space-around', gap: '1.5rem',
  marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #eee',
  color: '#555', fontWeight: 500, fontSize: '1.1rem',
};

interface ModalProps {
  image: {
    id: string;
    urls: {
      small: string;
      full: string;
    };
    alt_description: string;
    likes: number;
  };
  onClose: () => void;
}
interface PhotoStats {
  views: { total: number };
  downloads: { total: number };
}

const Modal: React.FC<ModalProps> = ({ image, onClose }) => {
  const [stats, setStats] = useState<PhotoStats | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);


  useEffect(() => {
    setIsLoadingStats(true);
    fetchPhotoStatistics(image.id)
      .then(data => {
        setStats(data);
      })
      .catch(err => console.error("Could not load stats:", err))
      .finally(() => setIsLoadingStats(false));
  }, [image.id]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={contentStyle} onClick={(e) => e.stopPropagation()}>
        <button style={closeButtonStyle} onClick={onClose}>×</button>
        {/* This now loads the high-resolution image directly */}
        <img style={imageStyle} src={image.urls.full} alt={image.alt_description} />
        <div style={statsStyle}>
          <span>❤️ Likes: {image.likes.toLocaleString()}</span>
          {isLoadingStats ? (
            <span>Loading stats...</span>
          ) : (
            <>
              <span>👁️ Views: {stats?.views.total.toLocaleString() ?? 'N/A'}</span>
              <span>📥 Downloads: {stats?.downloads.total.toLocaleString() ?? 'N/A'}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;