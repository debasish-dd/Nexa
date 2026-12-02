"use client";

import { useParams } from "next/navigation";
import { GroupInfoView } from "@/components/communities/GroupInfoView";

export default function GroupInfoPage() {
  const { conversationId } = useParams<{ conversationId: string }>();

  return <GroupInfoView conversationId={conversationId} />;
}