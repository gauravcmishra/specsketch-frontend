
import React from 'react';
export default function App(){
  return (
    <div className="container">
      <h1>SpecSketch</h1>
      <p>🏆 A simple, unique React app + minimal Express API to showcase <strong>Amazon Q in VS Code</strong>.</p>
      <ul>
        <li><strong>Form Builder</strong>: paste JSON schema → live form.</li>
        <li><strong>Table Builder</strong>: columns + rows → sortable table.</li>
        <li><strong>Code Exporter</strong>: types + component code you can copy.</li>
      </ul>
      <p style={{color:'var(--muted)'}}>
        API base is <code>{import.meta.env.VITE_API_BASE}</code>.
      </p>

    </div>
  );
}
