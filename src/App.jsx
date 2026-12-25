import { useState } from 'react'
import { total } from './logic.js'

export default function App() {
  const I=[['Notebook',60],['Pen',20],['Backpack',900]];
  const [q,set]=useState({});
  return <>{I.map(([n,p])=><p key={n}>{n}, ₹{p} <button onClick={()=>set({...q,[n]:(q[n]||0)+1})}>Add</button> × {q[n]||0}</p>)}<h2>Total: ₹{total(I,q)}</h2><button onClick={()=>set({})}>Empty cart</button></>
}
