
import React, { useState } from 'react';

const templateTS = (name:string)=>`export type ${name} = {\n  id: string;\n  title: string;\n  createdAt: string;\n}`;

const templateComponent = (name:string)=>`import React from 'react';\nimport type { ${name} } from './types';\n\nexport default function ${name}List({ items }: { items: ${name}[] }){\n  return (<ul>{items.map(i=> <li key={i.id}>{i.title}</li>)}</ul>);\n}`;

export default function CodeExporter(){
  const [model,setModel] = useState('Incident');
  return (
    <div className="container">
      <h2>Code Exporter</h2>
      <div className="card">
        <label>Model name</label>
        <input className="input" value={model} onChange={e=>setModel(e.target.value)} />
      </div>
      <div className="grid">
        <div className="card">
          <h3>TypeScript type</h3>
          <pre>{templateTS(model)}</pre>
        </div>
        <div className="card">
          <h3>React component</h3>
          <pre>{templateComponent(model)}</pre>
        </div>
      </div>
      <p style={{color:'var(--muted)'}}>Use Amazon Q to adapt these templates into your repository structure, generate tests, and wire up API calls.</p>
    </div>
  );
}
