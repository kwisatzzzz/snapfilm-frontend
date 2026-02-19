import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Generator } from './pages/Generator';
import { Progress } from './pages/Progress';
import { Result } from './pages/Result';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/generador" element={<Generator />} />
          <Route path="/progreso" element={<Progress />} />
          <Route path="/resultado" element={<Result />} />
        </Route>
        
        <Route path="/" element={<Navigate to="/generador" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;