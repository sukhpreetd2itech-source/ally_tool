"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { FormField } from "@/features/auth/components/form-field";
import { usePermissions } from "@/features/admin/hooks/use-permissions";
import { PERMISSION_KEYS } from "@/constants/permissions";
import {
  createOrganization,
  getCurrentOrganization,
  listOrganizations,
  updateOrganization,
} from "@/services/admin-service";
import { ApiError } from "@/services/api-client";

const schema = z.object({ name: z.string().min(2) });
type FormValues = z.infer<typeof schema>;

export default function AdminOrganizationPage() {
  const { can } = usePermissions();
  const [orgId, setOrgId] = useState<number | null>(null);
  const [orgs, setOrgs] = useState<{ id: number; name: string }[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const editForm = useForm<FormValues>({ resolver: zodResolver(schema) });
  const createForm = useForm<FormValues>({ resolver: zodResolver(schema) });

  const load = () => {
    getCurrentOrganization()
      .then((res) => {
        setOrgId(res.data.id);
        editForm.reset({ name: res.data.name });
      })
      .catch(() => {});
    listOrganizations()
      .then((res) => setOrgs(res.data))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const onSave = async (values: FormValues) => {
    setError(null);
    setMessage(null);
    try {
      await updateOrganization(values.name);
      setMessage("Organization updated.");
      load();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Update failed");
    }
  };

  const onCreate = async (values: FormValues) => {
    setError(null);
    try {
      const res = await createOrganization(values.name);
      setMessage(`Created organization ${res.data.id}. Switch org from the app menu to activate it.`);
      load();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Create failed");
    }
  };

  return (
    <div className="max-w-xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Organization</h1>
        <p className="mt-2 text-sm text-muted">
          Organizations are identified by numeric <strong>id</strong> (1, 2, 3…). Members link via{" "}
          <code className="text-xs">organization_id</code> and <code className="text-xs">role_id</code>.
        </p>
      </div>

      {orgId != null && (
        <p className="rounded-lg bg-primary-muted px-4 py-2 text-sm">
          Active org id: <span className="font-mono text-xs">#{orgId}</span>
        </p>
      )}

      {can(PERMISSION_KEYS.ORG_UPDATE) && (
        <form onSubmit={editForm.handleSubmit(onSave)} className="space-y-4 rounded-xl border border-border bg-white p-6">
          <h2 className="font-semibold">Edit current organization</h2>
          <FormField label="Name" id="name" registration={editForm.register("name")} error={editForm.formState.errors.name} />
          {error && <p className="text-sm text-red-600">{error}</p>}
          {message && <p className="text-sm text-green-700">{message}</p>}
          <Button type="submit" isLoading={editForm.formState.isSubmitting}>Save</Button>
        </form>
      )}

      {can(PERMISSION_KEYS.ORG_CREATE) && (
        <form
          onSubmit={createForm.handleSubmit(onCreate)}
          className="space-y-4 rounded-xl border border-dashed border-primary/40 bg-white p-6"
        >
          <h2 className="font-semibold">Create another organization</h2>
          <FormField label="New org name" id="newName" registration={createForm.register("name")} error={createForm.formState.errors.name} />
          <Button type="submit" variant="outline" isLoading={createForm.formState.isSubmitting}>
            Create organization
          </Button>
        </form>
      )}

      <div className="rounded-xl border border-border bg-white p-6">
        <h2 className="font-semibold">Your organizations</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {orgs.map((o) => (
            <li key={o.id} className="flex justify-between gap-4 border-b border-border py-2 last:border-0">
              <span>{o.name}</span>
              <span className="font-mono text-xs text-muted">{o.id}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
