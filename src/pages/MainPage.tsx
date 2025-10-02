import { useState, useEffect, useRef, useCallback } from 'react';
import type { FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchInitialPhotos, searchPhotos } from '../api/unsplash';
import { addToHistory } from '../utils/history';
import Modal from '../components/Modal';

interface UnsplashImage {
  id: string;
  alt_description: string;
  urls: { small: string; full: string; };
  likes: number;
}

const MainPage = () => {
  const [images, setImages] = useState<UnsplashImage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [activeSearch, setActiveSearch] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<UnsplashImage | null>(null);

  const location = useLocation();
  const observer = useRef<IntersectionObserver | null>(null);

  const lastImageElementRef = useCallback((node: HTMLDivElement) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setPage(prevPage => prevPage + 1);
    });
    if (node) observer.current.observe(node);
  }, [loading]);

  const fetchData = useCallback(async (searchTerm: string | null, pageNum: number) => {
    setLoading(true);
    setError(null);
    try {
      if (!searchTerm && pageNum > 1) { setLoading(false); return; }
      const results = searchTerm ? await searchPhotos(searchTerm, pageNum) : await fetchInitialPhotos(pageNum);
      setImages(prevImages => pageNum === 1 ? results : [...prevImages, ...results]);
      if (searchTerm && pageNum === 1) addToHistory(searchTerm);
    } catch {
      setError('Failed to fetch results.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (page > 1 && activeSearch) fetchData(activeSearch, page);
  }, [page, activeSearch, fetchData]);

  useEffect(() => {
    const historySearchTerm = location.state?.searchTerm;
    const newSearchTerm = historySearchTerm !== undefined ? historySearchTerm : null;
    setPage(1);
    setActiveSearch(newSearchTerm);
    fetchData(newSearchTerm, 1);
  }, [location.state, fetchData]);

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!query || query === activeSearch) return;
    setPage(1);
    setActiveSearch(query);
    fetchData(query, 1);
  };

  return (
    <>
      <div className="search-container">
        <form onSubmit={handleSearchSubmit}>
          <input type="text" placeholder="Search for photos..." value={query} onChange={(e) => setQuery(e.target.value)} disabled={loading} />
          <button type="submit" disabled={loading}>
            {loading && page === 1 ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>
      {selectedImage && <Modal image={selectedImage} onClose={() => setSelectedImage(null)} />}
      {error && <div className="status-message">{error}</div>}
      <div className="image-grid">
        {images.map((image, index) => {
          const isLastImage = images.length === index + 1;
          const isSearchActive = activeSearch !== null;
          return (
            <div key={image.id} ref={isLastImage && isSearchActive ? lastImageElementRef : null} className="image-item" onClick={() => setSelectedImage(image)}>
              <img src={image.urls.small} alt={image.alt_description} />
            </div>
          );
        })}
      </div>
      {loading && <div className="status-message">Loading...</div>}
    </>
  );
};

export default MainPage;