import React, { useState, useEffect } from 'react';
import { z } from 'zod';

type Field = { name: string; label?: string; type: string; required?: boolean; options?: string[] };
type Schema = { fields: Field[] };

const defaultSchema = {
  fields: [
    { name:'fullName', label:'Full name', type:'text', required:true },
    { name:'email', type:'email', required:true },
    { name:'age', type:'number' },
    { name:'role', type:'select', options:['Developer','Tester','Manager'] }
  ]
};

// Read API base from env for production (Amplify)
// VITE_API_BASE=http://<your-eb-env>.elasticbeanstalk.com
const BASE = (import.meta as any).env?.VITE_API_BASE || '';

export default function FormBuilder(){
  const [raw,setRaw] = useState(JSON.stringify(defaultSchema, null, 2));
  const [schema,setSchema] = useState<Schema|null>(null);
  const [values,setValues] = useState<Record<string,string>>({});
  const [errors,setErrors] = useState<Record<string,string>>({});
  const [recent,setRecent] = useState<any[]>([]);

  const parseLocal = () => {
    try { setSchema(JSON.parse(raw)); setErrors({}); }
    catch(e:any){ alert('Invalid JSON: ' + e.message); }
  };

  async function api(path: string, init?: RequestInit){
    const res = await fetch(BASE + path, {
      headers:{'Content-Type':'application/json'},
      ...init
    });
    if(!res.ok) throw new Error(await res.text());
    return res.json();
  }

  const parseServer = async () => {
    try {
      const body = { schema: JSON.parse(raw) };
      const res: any = await api('/api/spec-to-form', { method:'POST', body: JSON.stringify(body) });
      setSchema(res.schema);
      await api('/api/spec/save', { method:'POST', body: JSON.stringify({ schema: res.schema }) });
      const rec = await api('/api/spec/recent');
      setRecent(rec);
    } catch (err:any) {
      alert('API error: ' + err.message);
    }
  };

  // Build the Zod shape per field (no pipe/optional typing issues)
  const zodSchema = React.useMemo(() => {
    if (!schema) return null;

    const fieldToZod = (f: Field) => {
      let base:
        | z.ZodString
        | z.ZodNumber
        | z.ZodEffects<z.ZodNumber, number, unknown>;

      if (f.type === 'email') {
        base = z.string().email({ message: 'Invalid email address' });
      } else if (f.type === 'number') {
        // coerce number from input string
        base = z.coerce.number({ invalid_type_error: 'Must be a number' });
      } else {
        base = z.string();
      }
      return f.required ? base : base.optional();
    };

    const shape: Record<string, z.ZodTypeAny> = {};
    for (const f of schema.fields) shape[f.name] = fieldToZod(f);

    return z.object(shape);
  }, [schema]);

  const submit = () => {
    if (!zodSchema) return;
    const parseRes = zodSchema.safeParse(values);
    if (!parseRes.success) {
      const err: Record<string,string> = {};
      parseRes.error.issues.forEach(i => { err[i.path[0] as string] = i.message; });
      setErrors(err);
      return;
    }
    alert('Submitted:\n' + JSON.stringify(parseRes.data, null, 2));
  };

  useEffect(()=>{ parseLocal(); },[]);

  return (
    <div className="container">
      <h2>Form Builder</h2>
      <div className="grid">
        <div className="card">
          <h3>Schema</h3>
          <textarea
            className="input"
            style={{height:240}}
            value={raw}
            onChange={e=>setRaw(e.target.value)}
            aria-label="JSON schema"
          />
          <div style={{display:'flex', gap:8, marginTop:8}}>
            <button className="btn" onClick={parseLocal}>Generate (local)</button>
            <button className="btn" onClick={parseServer}>Generate (via API)</button>
          </div>
        </div>
        <div className="card">
          <h3>Preview</h3>
          {!schema && <p style={{color:'var(--muted)'}}>Paste JSON schema and click Generate.</p>}
          {schema && (
            <form onSubmit={e=>{e.preventDefault(); submit();}}>
              {schema.fields.map(f => {
                const id = `field-${f.name}`;
                return (
                  <div key={f.name} style={{marginBottom:10}}>
                    <label htmlFor={id}>{f.label || f.name}{f.required ? ' *' : ''}</label>
                    {f.type==='select' ? (
                      <select
                        id={id}
                        className="input"
                        value={values[f.name]||''}
                        onChange={e=>setValues(v=>({...v,[f.name]:e.target.value}))}
                      >
                        <option value="">-- select --</option>
                        {(f.options||[]).map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input
                        id={id}
                        className="input"
                        type={f.type==='number' ? 'number' : f.type}
                        value={values[f.name]||''}
                        onChange={e=>setValues(v=>({...v,[f.name]:e.target.value}))}
                      />
                    )}
                    {errors[f.name] && <div style={{color:'#ff9aa2',fontSize:12}}>{errors[f.name]}</div>}
                  </div>
                );
              })}
              <button className="btn" type="submit">Submit</button>
            </form>
          )}
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <h3>Recent Schemas (saved via API)</h3>
        <pre>{JSON.stringify(recent,null,2)}</pre>
      </div>
    </div>
  );
}
