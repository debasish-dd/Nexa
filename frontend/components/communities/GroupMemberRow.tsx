import type { GroupMember } from "@/types/chat";
import { Avatar } from "@/components/communities/Avatar";

const ROLE_LABELS: Record<string, string> = { admin: "Admin", mod: "Mod" };

export function GroupMemberRow({
  member,
  isMe,
}: {
  member: GroupMember;
  isMe: boolean;
}) {
  const name = member.displayName || member.username;
  const roleLabel = ROLE_LABELS[member.role];

  return (
    <li className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
      <Avatar url={member.avatarUrl} name={name} />

      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-[var(--text)]">
          {name}
          {isMe && (
            <span className="font-normal text-[var(--muted)]"> (You)</span>
          )}
        </p>
        {member.displayName && (
          <p className="truncate text-xs text-[var(--muted)]">
            @{member.username}
          </p>
        )}
      </div>

      {roleLabel && (
        <span className="shrink-0 rounded-full border border-[var(--border)] px-2 py-0.5 text-xs font-semibold text-[var(--accent-text)]">
          {roleLabel}
        </span>
      )}
    </li>
  );
}