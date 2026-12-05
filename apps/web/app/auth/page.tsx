import SkillsyncAuthentication from "../../components/auth";

export default async function AuthenticationPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string | string[] }>;
}) {
  const { mode } = await searchParams;
  const initialMode = mode === "signUp" ? "signUp" : "signIn";

  return (
    <SkillsyncAuthentication
      key={initialMode}
      initialMode={initialMode}
    />
  );
}
