// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@components/layout/Layout';
import Home from '@pages/Home';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* The only active page for now */}
          <Route path="/" element={<Home />} />
          
          {/* For now, any other link will just redirect back to Home */}
          <Route path="*" element={<Home />} /> 
        </Route>
      </Routes>
    </BrowserRouter>
  );
}