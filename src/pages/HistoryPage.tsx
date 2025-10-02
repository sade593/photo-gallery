import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistory } from '../utils/history'; 

const HistoryPage = () => {
  const [history, setHistory] = useState<string[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleHistoryClick = (term: string) => {
    navigate('/', { state: { searchTerm: term } });
  };

  return (
    <div className="history-page">
      <h2 className="history-title">Search History</h2>
      {history.length > 0 ? (
        <ul className="history-tag-container">
          {history.map((term, index) => (
            <li key={index} className="history-tag" onClick={() => handleHistoryClick(term)}>
              {term}
            </li>
          ))}
        </ul>
      ) : (
        <p>You have no search history yet.</p>
      )}
    </div>
  );
};

export default HistoryPage;