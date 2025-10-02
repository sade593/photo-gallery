const API_URL = 'https://api.unsplash.com';
const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export const fetchInitialPhotos = async (page: number) => {
  const response = await fetch(
    `${API_URL}/photos?per_page=20&page=${page}&client_id=${ACCESS_KEY}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch photos');
  }
  return await response.json();
};

export const searchPhotos = async (query: string, page: number) => {
  const response = await fetch(
    `${API_URL}/search/photos?per_page=20&query=${query}&page=${page}&client_id=${ACCESS_KEY}`
  );
  if (!response.ok) {
    throw new Error('Failed to search for photos');
  }
  const data = await response.json();
  return data.results;
};

// This is the function that was missing from your file
export const fetchPhotoStatistics = async (photoId: string) => {
  const response = await fetch(
    `${API_URL}/photos/${photoId}/statistics?client_id=${ACCESS_KEY}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch photo statistics');
  }
  return await response.json();
};