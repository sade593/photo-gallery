import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import MainPage from './pages/MainPage';
import HistoryPage from './pages/HistoryPage';
import './styles.css'; // Make sure this is using your new styles.css file

function App() {
  // NOTE: The 'key' logic we added before is removed for simplicity,
  // as the new MainPage logic handles resets correctly.
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Main</Link>
        <Link to="/history">History</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;