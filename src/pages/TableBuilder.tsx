
import React, { useMemo, useState } from 'react';

type Col = { key:string; label:string };
const sampleCols = JSON.stringify([{key:'name',label:'Name'},{key:'role',label:'Role'},{key:'age',label:'Age'}], null, 2);
const sampleRows = JSON.stringify([
  {name:'Asha',role:'Developer',age:28},
  {name:'Jay',role:'Tester',age:31},
  {name:'Arjun',role:'Manager',age:42}
], null, 2);

export default function TableBuilder(){
  const [colsRaw,setColsRaw] = useState(sampleCols);
  const [rowsRaw,setRowsRaw] = useState(sampleRows);
  const [sortKey,setSortKey] = useState<string>('');
  const [asc,setAsc] = useState(true);

  const cols: Col[] = useMemo(()=>{ try{return JSON.parse(colsRaw)}catch{return[]} },[colsRaw]);
  const rows: any[] = useMemo(()=>{ try{return JSON.parse(rowsRaw)}catch{return[]} },[rowsRaw]);
  const sorted = useMemo(()=>{
    if(!sortKey) return rows;
    return [...rows].sort((a,b)=>{
      const x=a[sortKey], y=b[sortKey];
      return (x>y?1:x<y?-1:0) * (asc?1:-1);
    });
  },[rows,sortKey,asc]);

  return (
    <div className="container">
      <h2>Table Builder</h2>
      <div className="grid">
        <div className="card">
          <h3>Columns</h3>
          <textarea className="input" style={{height:140}} value={colsRaw} onChange={e=>setColsRaw(e.target.value)} />
          <h3>Rows</h3>
          <textarea className="input" style={{height:140}} value={rowsRaw} onChange={e=>setRowsRaw(e.target.value)} />
        </div>
        <div className="card">
          <h3>Preview</h3>
          <div style={{overflowX:'auto'}}>
            <table style={{borderCollapse:'collapse', width:'100%'}}>
              <thead><tr>
                {cols.map(c => (
                  <th key={c.key} style={{textAlign:'left', padding:'6px 8px', borderBottom:'1px solid #223', cursor:'pointer'}}
                      onClick={()=>{setAsc(k=>c.key===sortKey?!k:true); setSortKey(c.key);}}>
                    {c.label} {sortKey===c.key ? (asc?'▲':'▼') : ''}
                  </th>
                ))}
              </tr></thead>
              <tbody>
                {sorted.map((r,i)=>(
                  <tr key={i}>
                    {cols.map(c => <td key={c.key} style={{padding:'6px 8px',borderBottom:'1px solid #223'}}>{String(r[c.key]??'')}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
