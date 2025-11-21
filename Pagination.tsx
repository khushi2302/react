import React from "react";
export const Pagination: React.FC<{
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}> = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="flex gap-2 items-center">
      <button disabled={page===1} onClick={()=>onChange(page-1)} className="px-2 py-1 border rounded disabled:opacity-50">Prev</button>
      {pages.map(p=> (
        <button key={p} onClick={()=>onChange(p)} className={`px-3 py-1 rounded ${p===page? 'bg-blue-600 text-white' : 'border'}`}>{p}</button>
      ))}
      <button disabled={page===totalPages} onClick={()=>onChange(page+1)} className="px-2 py-1 border rounded disabled:opacity-50">Next</button>
    </div>
  );
};