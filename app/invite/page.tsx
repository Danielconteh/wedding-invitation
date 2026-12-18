import InvitationExperience from "@/components/invitation-experience";
export const dynamic = "force-dynamic";
export default async function InvitePage({ searchParams }: { searchParams: Promise<{ code?: string }> }) { const { code = "" } = await searchParams; return <InvitationExperience passcode={code} />; }
