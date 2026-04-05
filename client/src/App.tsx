import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import AdsListPage from './pages/AdsList/AdsList';
import AdViewPage from './pages/AdView/AdView';
import AdEditPage from './pages/AdEdit';

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate to="/ads" replace />} />
        <Route path="ads" element={<AdsListPage />} />
        <Route path="ads/:id" element={<AdViewPage />} />
        <Route path="ads/:id/edit" element={<AdEditPage />} />
      </Route>
    </Routes>
  );
}

export default App;
