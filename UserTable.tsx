import React, { useMemo, useState } from "react";
import { useUsers } from "../context/UsersProvider";
import { UserRow } from "./UserRow";
import { Modal } from "./Modal";
import { UserForm } from "./UserForm";
import { ConfirmDialog } from "./ConfirmDialog";
import { Pagination } from "./Pagination";
import { useDebounce } from "../hooks/useDebounce";

export const UserTable: React.FC = () => {
  const { users, loading, error, addUser, updateUser, deleteUser } = useUsers();
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search, 250);

  const [createOpen, setCreateOpen] = useState(false);
  const [editUser, setEditUser] = useState<any | null>(null);
  const [deleteUserTarget, setDeleteUserTarget] = useState<any | null>(null);

  // pagination
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filtered = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  }, [users, debounced]);

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const pageData = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleCreate = (data: any) => {
    addUser({
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: { name: data.companyName },
    });
    setCreateOpen(false);
  };

  const handleEdit = (data: any) => {
    if (!editUser) return;
    updateUser({
      ...editUser,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: { name: data.companyName },
    });
    setEditUser(null);
  };

  const handleDelete = () => {
    if (!deleteUserTarget) return;
    deleteUser(deleteUserTarget.id);
    setDeleteUserTarget(null);
  };

  if (loading) return <div>Loading users...</div>;
  if (error) return <div className="text-red-600">Error: {error}</div>;

  return (
    <div className="bg-white shadow rounded p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name or email"
            className="border rounded p-2"
          />
          <button onClick={() => setCreateOpen(true)} className="px-3 py-1 bg-green-600 text-white rounded">
            New User
          </button>
        </div>
        <div className="text-sm text-gray-500">Showing {filtered.length} result{filtered.length !== 1 ? "s" : ""}</div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-left bg-gray-50">
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Company</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageData.map((u) => (
              <UserRow key={u.id} user={u} onEdit={(user) => setEditUser(user)} onDelete={(user) => setDeleteUserTarget(user)} />
            ))}
            {pageData.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Pagination page={page} totalPages={totalPages} onChange={(p) => setPage(p)} />
        <div className="text-sm text-gray-500">Page {page} / {totalPages}</div>
      </div>

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create User">
        <UserForm onCancel={() => setCreateOpen(false)} onSubmit={handleCreate} />
      </Modal>

      <Modal open={!!editUser} onClose={() => setEditUser(null)} title="Edit User">
        {editUser && <UserForm initial={editUser} onCancel={() => setEditUser(null)} onSubmit={handleEdit} />}
      </Modal>

      <ConfirmDialog
        open={!!deleteUserTarget}
        title="Delete user"
        message={`Are you sure you want to delete ${deleteUserTarget?.name}?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteUserTarget(null)}
      />
    </div>
  );
};