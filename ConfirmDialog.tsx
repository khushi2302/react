import React from "react";
import { Modal } from "./Modal";
export const ConfirmDialog: React.FC<{
  open: boolean;
  title?: string;
  message?: string;
  onConfirm: () => void;
  onCancel: () => void;
}> = ({ open, title = "Confirm", message, onConfirm, onCancel }) => {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <p className="mb-4">{message}</p>
      <div className="flex justify-end gap-2">
        <button className="px-3 py-1 rounded border" onClick={onCancel}>Cancel</button>
        <button className="px-3 py-1 rounded bg-red-500 text-white" onClick={onConfirm}>Delete</button>
      </div>
    </Modal>
  );
};