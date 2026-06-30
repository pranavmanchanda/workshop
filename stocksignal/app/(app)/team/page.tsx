"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { mockUsers, mockLocations } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import type { UserRole } from "@/lib/types";

const ROLE_LABEL: Record<UserRole, string> = {
  owner: "Owner",
  manager: "Manager",
  viewer: "Viewer",
};

const ROLE_BADGE: Record<UserRole, "accent" | "neutral"> = {
  owner: "accent",
  manager: "neutral",
  viewer: "neutral",
};

function getAssignedStores(role: UserRole, assignedLocationIds: string[]): string {
  if (role === "owner") return "All stores";
  if (assignedLocationIds.length === 0) return "—";
  return assignedLocationIds
    .map(id => mockLocations.find(l => l.id === id)?.name ?? id)
    .join(", ");
}

export default function TeamPage() {
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<"manager" | "viewer">("manager");
  const [inviteStores, setInviteStores] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function toggleStore(locationId: string) {
    setInviteStores(prev =>
      prev.includes(locationId)
        ? prev.filter(id => id !== locationId)
        : [...prev, locationId]
    );
  }

  function handleSendInvite(e: React.FormEvent) {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setSuccessMessage(`Invite sent to ${inviteEmail.trim()}`);
    setInviteEmail("");
    setInviteRole("manager");
    setInviteStores([]);
  }

  return (
    <div className="space-y-8 p-6 max-w-4xl">
      {/* Page heading */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Team</h1>
        <Button
          variant="primary"
          size="md"
          onClick={() => {
            setShowInviteForm(v => !v);
            setSuccessMessage(null);
          }}
        >
          Invite member
        </Button>
      </div>

      {/* Invite form */}
      {showInviteForm && (
        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)] p-5 space-y-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">Invite a new member</h2>
          {successMessage ? (
            <div className="flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border-success)] bg-[var(--bg-success)] px-4 py-3">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-[var(--text-success)]">
                <path d="M13 4L6.5 11L3 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p className="text-sm text-[var(--text-success)]">{successMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleSendInvite} className="space-y-4">
              <Input
                label="Email address"
                type="email"
                placeholder="colleague@example.com"
                value={inviteEmail}
                onChange={e => setInviteEmail(e.target.value)}
                required
              />
              <Select
                label="Role"
                value={inviteRole}
                onChange={e => setInviteRole(e.target.value as "manager" | "viewer")}
                options={[
                  { value: "manager", label: "Manager" },
                  { value: "viewer", label: "Viewer" },
                ]}
              />
              <div className="space-y-2">
                <p className="text-sm font-medium text-[var(--text-primary)]">Assign stores</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {mockLocations.map(loc => (
                    <label
                      key={loc.id}
                      className="flex cursor-pointer items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 py-2 text-sm text-[var(--text-primary)] hover:bg-[var(--surface-1)] transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={inviteStores.includes(loc.id)}
                        onChange={() => toggleStore(loc.id)}
                        className="accent-[var(--text-accent)]"
                      />
                      {loc.name}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" variant="primary" size="md">
                  Send invite
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  onClick={() => setShowInviteForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Members table */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">Members</h2>
        <div className="overflow-x-auto rounded-[var(--radius)] border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-1)]">
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Name</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Email</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Role</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Assigned stores</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]">Joined</th>
                <th className="px-4 py-3 text-left font-medium text-[var(--text-muted)]"></th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user, i) => (
                <tr
                  key={user.id}
                  className={[
                    "border-b border-[var(--border)] last:border-0",
                    i % 2 === 0 ? "bg-[var(--surface-0)]" : "bg-[var(--surface-1)]",
                  ].join(" ")}
                >
                  <td className="px-4 py-3 font-medium text-[var(--text-primary)]">{user.name}</td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">{user.email}</td>
                  <td className="px-4 py-3">
                    <Badge role={ROLE_BADGE[user.role]}>{ROLE_LABEL[user.role]}</Badge>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    {getAssignedStores(user.role, user.assignedLocationIds)}
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    {formatDate(user.joinedAt)}
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={user.role === "owner"}
                      className="text-[var(--text-danger)] hover:bg-[var(--bg-danger)] hover:text-[var(--text-danger)]"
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

      {/* Pending invites */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">Pending invites</h2>
        <div className="flex items-center justify-center rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface-1)] px-4 py-8">
          <p className="text-sm text-[var(--text-muted)]">No pending invites</p>
        </div>
      </div>

      {/* Role note */}
      <p className="text-xs text-[var(--text-muted)]">
        Managers can view and act on reorders for their assigned stores only. Viewers have read-only access.
      </p>
    </div>
  );
}
