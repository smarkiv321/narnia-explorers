import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MapPage from './pages/MapPage';
import SpotDetailPage from './pages/SpotDetailPage';
import SearchPage from './pages/SearchPage';
import SubmitPage from './pages/SubmitPage';
import ProfilePage from './pages/ProfilePage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<MapPage />} />
            <Route path="/spot/:id" element={<SpotDetailPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/submit" element={<SubmitPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
