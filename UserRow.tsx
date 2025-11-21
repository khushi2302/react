import React from "react";
import type { User } from "../types";

export const UserRow: React.FC<{
  user: User;
  onEdit: (u: User) => void;
  onDelete: (u: User) => void;
}> = ({ user, onEdit, onDelete }) => {
  return (
    <tr className="hover:bg-gray-50">
      <td className="p-2">{user.name}</td>
      <td className="p-2">{user.email}</td>
      <td className="p-2">{user.phone ?? "-"}</td>
      <td className="p-2">{user.company?.name ?? "-"}</td>
      <td className="p-2">
        <div className="flex gap-2">
          <button onClick={()=>onEdit(user)} className="px-2 py-1 border rounded text-sm">Edit</button>
          <button onClick={()=>onDelete(user)} className="px-2 py-1 border rounded text-sm text-red-600">Delete</button>
        </div>
      </td>
    </tr>
  );
};