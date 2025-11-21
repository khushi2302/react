import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { User } from "../types";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  companyName: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export const UserForm: React.FC<{
  initial?: User | null;
  onCancel: () => void;
  onSubmit: (data: FormData) => void;
}> = ({ initial, onCancel, onSubmit }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initial?.name ?? "",
      email: initial?.email ?? "",
      phone: initial?.phone ?? "",
      companyName: initial?.company?.name ?? "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input {...register("name")} className="mt-1 block w-full rounded border p-2" />
        {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium">Email</label>
        <input {...register("email")} className="mt-1 block w-full rounded border p-2" />
        {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium">Phone</label>
        <input {...register("phone")} className="mt-1 block w-full rounded border p-2" />
      </div>

      <div>
        <label className="block text-sm font-medium">Company</label>
        <input {...register("companyName")} className="mt-1 block w-full rounded border p-2" />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button>
        <button type="submit" disabled={isSubmitting} className="px-3 py-1 bg-blue-600 text-white rounded">Save</button>
      </div>
    </form>
  );
};