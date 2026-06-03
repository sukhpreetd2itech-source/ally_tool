"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createRole,
  deleteRole,
  listPermissions,
  listRoles,
  setRolePermissions,
  type Permission,
  type Role,
} from "@/services/admin-service";
import { ApiError } from "@/services/api-client";

export default function AdminRolesPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [newRoleName, setNewRoleName] = useState("");
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [selectedPerms, setSelectedPerms] = useState<Set<number>>(new Set());
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    listRoles().then((r) => setRoles(r.data)).catch(() => {});
    listPermissions().then((r) => setPermissions(r.data)).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const selectRole = (role: Role) => {
    setSelectedRoleId(role.id);
    const ids = new Set(
      role.permissions?.map((rp) => rp.permission.id) ?? [],
    );
    setSelectedPerms(ids);
  };

  const togglePerm = (id: number) => {
    setSelectedPerms((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleCreate = async () => {
    if (!newRoleName.trim()) return;
    setError(null);
    try {
      await createRole({ name: newRoleName.trim() });
      setNewRoleName("");
      load();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Failed");
    }
  };

  const handleSavePerms = async () => {
    if (!selectedRoleId) return;
    setSaving(true);
    setError(null);
    try {
      await setRolePermissions(selectedRoleId, Array.from(selectedPerms));
      load();
      const updated = roles.find((r) => r.id === selectedRoleId);
      if (updated) selectRole(updated);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (roleId: number) => {
    if (!confirm("Delete this role?")) return;
    try {
      await deleteRole(roleId);
      setSelectedRoleId(null);
      load();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Failed");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Roles & RBAC</h1>
        <p className="mt-2 text-sm text-muted">
          Roles belong to an organization (by <code className="text-xs">organization_id</code>).
          Members reference roles by <code className="text-xs">role_id</code>.
          Permission links use numeric <code className="text-xs">permission_id</code>; labels like{" "}
          <code className="text-xs">org:read</code> are permission codes for JWT checks.
        </p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex flex-wrap gap-2">
        <Input
          placeholder="New role name"
          value={newRoleName}
          onChange={(e) => setNewRoleName(e.target.value)}
          className="max-w-xs"
        />
        <Button type="button" onClick={handleCreate}>Create role</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-white">
          <h2 className="border-b border-border px-4 py-3 font-semibold">Roles</h2>
          <ul className="divide-y divide-border">
            {roles.map((role) => (
              <li key={role.id}>
                <button
                  type="button"
                  onClick={() => selectRole(role)}
                  className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm hover:bg-primary-muted ${
                    selectedRoleId === role.id ? "bg-primary-muted" : ""
                  }`}
                >
                  <span>
                    <span className="font-medium">{role.name}</span>
                    {role.isSystem && (
                      <span className="ml-2 text-xs text-muted">(system)</span>
                    )}
                  </span>
                  <span className="font-mono text-xs text-muted">#{role.id}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-white p-4">
          <h2 className="font-semibold">Permissions</h2>
          {!selectedRoleId ? (
            <p className="mt-4 text-sm text-muted">Select a role to edit permissions.</p>
          ) : (
            <>
              <p className="mt-2 text-xs text-muted font-mono">role_id: #{selectedRoleId}</p>
              <div className="mt-4 max-h-80 space-y-2 overflow-y-auto">
                {permissions.map((p) => (
                  <label
                    key={p.id}
                    className="flex cursor-pointer items-start gap-2 rounded-lg border border-border p-2 hover:bg-surface"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPerms.has(p.id)}
                      onChange={() => togglePerm(p.id)}
                      className="mt-1"
                    />
                    <span>
                      <span className="font-mono text-xs text-muted">#{p.id}</span>
                      <span className="block text-sm font-medium">{p.key}</span>
                      {p.description && (
                        <span className="block text-xs text-muted">{p.description}</span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <Button type="button" onClick={handleSavePerms} isLoading={saving}>
                  Save permissions
                </Button>
                {!roles.find((r) => r.id === selectedRoleId)?.isSystem && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleDelete(selectedRoleId)}
                  >
                    Delete role
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
