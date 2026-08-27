import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Library from './pages/Library';
import SharedAsset from './pages/SharedAsset';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Library />} />
        <Route path="/share/:token" element={<SharedAsset />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
