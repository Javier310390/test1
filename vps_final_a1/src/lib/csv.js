
export function parseCSV(text){ const sep=text.includes(';')?';':','; const lines=text.trim().split(/?
/); const headers=lines.shift().split(sep); return lines.map(l=>{const cols=l.split(sep); const o={}; headers.forEach((h,i)=>o[h]=cols[i]||''); return o;});}
export function toCSV(rows){ if(!rows.length)return''; const h=Object.keys(rows[0]); const body=rows.map(r=>h.map(x=>r[x]).join(',')); return [h.join(','),...body].join('
'); }
