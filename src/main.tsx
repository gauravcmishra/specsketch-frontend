
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './styles.css';
import App from './pages/App';
import FormBuilder from './pages/FormBuilder';
import TableBuilder from './pages/TableBuilder';
import CodeExporter from './pages/CodeExporter';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <header className="container">
        <div><Link to="/" style={{color:'var(--text)', textDecoration:'none'}}>🧩 SpecSketch</Link></div>
        <nav style={{display:'flex',gap:12}}>
          <Link to="/form">Form</Link>
          <Link to="/table">Table</Link>
          <Link to="/export">Export</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<App/>} />
        <Route path="/form" element={<FormBuilder/>} />
        <Route path="/table" element={<TableBuilder/>} />
        <Route path="/export" element={<CodeExporter/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
