"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  inviteMember,
  listMembers,
  listRoles,
  removeMember,
  updateMemberRole,
  type Member,
  type Role,
} from "@/services/admin-service";
import { ApiError } from "@/services/api-client";

export default function AdminMembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [email, setEmail] = useState("");
  const [roleId, setRoleId] = useState<number | "">("");
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    listMembers().then((r) => setMembers(r.data)).catch(() => {});
    listRoles().then((r) => setRoles(r.data)).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await inviteMember(email, Number(roleId));
      setEmail("");
      load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Invite failed");
    }
  };

  const handleRoleChange = async (memberId: number, newRoleId: number) => {
    try {
      await updateMemberRole(memberId, newRoleId);
      load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Update failed");
    }
  };

  const handleRemove = async (memberId: number) => {
    if (!confirm("Remove this member?")) return;
    try {
      await removeMember(memberId);
      load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Remove failed");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Members</h1>
        <p className="mt-2 text-sm text-muted">
          Each member row has ids: <code className="text-xs">member.id</code>,{" "}
          <code className="text-xs">user_id</code>, <code className="text-xs">role_id</code>.
        </p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <form
        onSubmit={handleInvite}
        className="flex flex-wrap items-end gap-4 rounded-xl border border-border bg-white p-6"
      >
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="roleId">Role (by id)</Label>
          <select
            id="roleId"
            value={roleId}
            onChange={(e) => setRoleId(e.target.value ? Number(e.target.value) : "")}
            required
            className="flex h-10 min-w-[200px] rounded-md border border-border px-3 text-sm"
          >
            <option value="">Select role</option>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit">Invite member</Button>
      </form>

      <div className="overflow-x-auto rounded-xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface">
            <tr>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">IDs</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3">{m.email}</td>
                <td className="px-4 py-3">
                  <select
                    value={m.roleId}
                    onChange={(e) => handleRoleChange(m.id, Number(e.target.value))}
                    className="rounded border border-border px-2 py-1 text-xs"
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted">
                  member #{m.id} · user #{m.userId}
                </td>
                <td className="px-4 py-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleRemove(m.id)}
                  >
                    Remove
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
