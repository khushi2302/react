import React from "react";
export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="max-w-6xl mx-auto p-4">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">React User Manager</h1>
        <p className="text-sm text-gray-600">Manage users locally (create/edit/delete) — demo app</p>
      </header>
      <main>{children}</main>
    </div>
  );
};