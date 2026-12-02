
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useChatStore } from "@/store/chatStore";
import { useAuthStore } from "@/store/authStore";
import { Avatar } from "@/components/communities/Avatar";
import { GroupMemberRow } from "@/components/communities/GroupMemberRow";
const ROLE_RANK: Record<string, number> = {
  admin: 0,
  mod: 1,
  member: 2,
};

function InfoHeader({ chatHref }: { chatHref: string }) {
  return (
    <header className="flex items-center gap-3 border-b border-[var(--border)] px-3 py-3">
      <Link
        href={chatHref}
        aria-label="Back to chat"
        className="rounded-full px-2 py-1 text-xl text-[var(--text)] hover:bg-[var(--surface-2)]"
      >
        ←
      </Link>
      <h1 className="font-semibold text-[var(--text)]">Group info</h1>
    </header>
  );
}

export function GroupInfoView({
  conversationId,
}: {
  conversationId: string;
}) {
  const details = useChatStore((s) => s.groups[conversationId]);
  const refreshGroup = useChatStore((s) => s.refreshGroup);
  const currentUserId = useAuthStore((s) => s.user?.id);

  const chatHref = `/communities/${conversationId}`;

  const hasDetails = Boolean(details);
  const [loadFinished, setLoadFinished] = useState(false);

  // Load group details directly when this page is opened on a cold load.
  useEffect(() => {
    let cancelled = false;

    if (!hasDetails) {
      refreshGroup(conversationId)
        .catch((error) => {
          console.error("Failed to load group details:", error);
        })
        .finally(() => {
          if (!cancelled) {
            setLoadFinished(true);
          }
        });
    }

    return () => {
      cancelled = true;
    };
  }, [hasDetails, conversationId, refreshGroup]);

  // Loading / error state
  if (!details) {
    return (
      <main className="mx-auto w-full max-w-2xl">
        <InfoHeader chatHref={chatHref} />

        <p className="p-8 text-center text-sm text-[var(--muted)]">
          {loadFinished ? (
            <>
              Couldn&apos;t load this group.{" "}
              <Link
                href={chatHref}
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                Back to chat
              </Link>
            </>
          ) : (
            "Loading group…"
          )}
        </p>
      </main>
    );
  }

  // Admin first, then moderators, then members alphabetically.
  const members = [...details.members].sort((a, b) => {
    const rankDiff =
      (ROLE_RANK[a.role] ?? 2) - (ROLE_RANK[b.role] ?? 2);

    if (rankDiff !== 0) return rankDiff;

    return (a.displayName || a.username).localeCompare(
      b.displayName || b.username,
    );
  });

  const count = members.length;
  const countLabel = `${count} ${count === 1 ? "member" : "members"}`;

  return (
    <main className="mx-auto w-full max-w-2xl pb-8">
      <InfoHeader chatHref={chatHref} />

      {/* Group profile */}
      <section className="flex flex-col items-center gap-3 border-b border-[var(--border)] px-4 py-6 text-center">
        <Avatar
          url={details.groupProfile}
          name={details.name}
          size="xl"
        />

        <div className="min-w-0">
          <h2 className="text-xl font-bold text-[var(--text)] [overflow-wrap:anywhere]">
            {details.name}
          </h2>

          <p className="text-sm text-[var(--muted)]">
            Group · {countLabel}
          </p>
        </div>
      </section>

      {/* Group description */}
      <section className="border-b border-[var(--border)] px-4 py-4">
        <h3 className="mb-1 text-sm font-semibold text-[var(--muted)]">
          Description
        </h3>

        {details.description ? (
          <p className="whitespace-pre-wrap text-[15px] text-[var(--text)] [overflow-wrap:anywhere]">
            {details.description}
          </p>
        ) : (
          <p className="text-sm italic text-[var(--muted)]">
            No description
          </p>
        )}
      </section>

      {/* Group members */}
      <section>
        <h3 className="px-4 py-3 text-sm font-semibold text-[var(--muted)]">
          {countLabel}
        </h3>

        <ul>
          {members.map((member) => (
            <GroupMemberRow
              key={member.userId}
              member={member}
              isMe={member.userId === currentUserId}
            />
          ))}
        </ul>
      </section>
    </main>
  );
}
