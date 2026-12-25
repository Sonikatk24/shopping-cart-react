export const total=(items,q)=>items.reduce((s,[n,p])=>s+p*(q[n]||0),0)
