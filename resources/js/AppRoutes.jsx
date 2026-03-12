import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell';
import EditorPage from './pages/EditorPage';
import GalleryPage from './pages/GalleryPage';

export default function App() {
    return (
        <AppShell>
            <Routes>
                <Route path="/" element={<EditorPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </AppShell>
    );
}