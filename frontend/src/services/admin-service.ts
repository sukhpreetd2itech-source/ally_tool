import { API_ROUTES, apiRequest } from "./api-client";

export interface Organization {
  id: number;
  name: string;
  roleId?: number;
  roleName?: string;
  permissions?: string[];
}

export interface Role {
  id: number;
  name: string;
  isSystem: boolean;
  organizationId: number;
  permissions?: { permission: { id: number; key: string; description: string | null } }[];
  _count?: { members: number };
}

export interface Permission {
  id: number;
  key: string;
  description: string | null;
}

export interface Member {
  id: number;
  userId: number;
  email: string;
  status: string;
  roleId: number;
  roleName: string;
  joinedAt: string;
}

export function listOrganizations() {
  return apiRequest<Organization[]>(API_ROUTES.ORGANIZATIONS);
}

export function getCurrentOrganization() {
  return apiRequest<Organization>(API_ROUTES.ORGANIZATIONS_CURRENT);
}

export function createOrganization(name: string) {
  return apiRequest<Organization>(API_ROUTES.ORGANIZATIONS, {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function updateOrganization(name: string) {
  return apiRequest<Organization>(API_ROUTES.ORGANIZATIONS_CURRENT, {
    method: "PATCH",
    body: JSON.stringify({ name }),
  });
}

export function listRoles() {
  return apiRequest<Role[]>(API_ROUTES.ADMIN_ROLES);
}

export function getRole(roleId: number) {
  return apiRequest<Role>(API_ROUTES.ADMIN_ROLE(roleId));
}

export function createRole(data: { name: string; permissionIds?: number[] }) {
  return apiRequest<Role>(API_ROUTES.ADMIN_ROLES, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateRole(roleId: number, name: string) {
  return apiRequest<Role>(API_ROUTES.ADMIN_ROLE(roleId), {
    method: "PATCH",
    body: JSON.stringify({ name }),
  });
}

export function setRolePermissions(roleId: number, permissionIds: number[]) {
  return apiRequest<Role>(`${API_ROUTES.ADMIN_ROLE(roleId)}/permissions`, {
    method: "PUT",
    body: JSON.stringify({ permissionIds }),
  });
}

export function deleteRole(roleId: number) {
  return apiRequest<{ message: string }>(API_ROUTES.ADMIN_ROLE(roleId), {
    method: "DELETE",
  });
}

export function listPermissions() {
  return apiRequest<Permission[]>(API_ROUTES.ADMIN_PERMISSIONS);
}

export function listMembers() {
  return apiRequest<Member[]>(API_ROUTES.ADMIN_MEMBERS);
}

export function inviteMember(email: string, roleId: number) {
  return apiRequest<Member>(`${API_ROUTES.ADMIN_MEMBERS}/invite`, {
    method: "POST",
    body: JSON.stringify({ email, roleId }),
  });
}

export function updateMemberRole(memberId: number, roleId: number) {
  return apiRequest<Member>(`${API_ROUTES.ADMIN_MEMBERS}/${memberId}`, {
    method: "PATCH",
    body: JSON.stringify({ roleId }),
  });
}

export function removeMember(memberId: number) {
  return apiRequest<{ message: string }>(`${API_ROUTES.ADMIN_MEMBERS}/${memberId}`, {
    method: "DELETE",
  });
}
