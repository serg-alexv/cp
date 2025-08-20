export function $(sel, root=document){ return root.querySelector(sel); }
export function $all(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }
export function waitDomReady(){ return new Promise(r=>{ if(document.readyState!=='loading') r(); else document.addEventListener('DOMContentLoaded', r); }); }
