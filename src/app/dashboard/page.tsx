import { createClient } from "@/lib/supabase/server";
import { signout } from "@/lib/actions/auth";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-semibold text-neutral-900">
          You&apos;re logged in
        </h1>
        <p className="mt-2 text-sm text-neutral-500">{user?.email}</p>
        <form action={signout} className="mt-6">
          <button
            type="submit"
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
          >
            Log out
          </button>
        </form>
      </div>
    </div>
  );
}
