export function AdminConfigError() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-md rounded-3xl bg-apple-bg p-8 shadow-sm ring-1 ring-black/5">
        <p className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
          Chambers admin
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-apple-label">
          Admin is not configured
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-apple-secondary">
          This deployment is missing the Supabase environment variables needed
          for admin sign-in. Add them in the hosting project settings, then
          redeploy.
        </p>
      </div>
    </main>
  );
}
