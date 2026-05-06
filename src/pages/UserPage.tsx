import { useEffect, useState } from "react";
import { ErrorState } from "../components/ErrorState";
import { Loader } from "../components/Loader";
import { UserGrid } from "../components/UserGrid";
import { fetchUsers } from "../services/api";
import type { UserProfile } from "../types/user";

export function UserPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadUsers() {
    setIsLoading(true);
    setError(null);

    try {
      const nextUsers = await fetchUsers();
      setUsers(nextUsers);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to load users.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    let shouldUpdate = true;

    fetchUsers()
      .then((nextUsers) => {
        if (shouldUpdate) {
          setUsers(nextUsers);
        }
      })
      .catch((caughtError: unknown) => {
        if (!shouldUpdate) {
          return;
        }

        setError(caughtError instanceof Error ? caughtError.message : "Unable to load users.");
      })
      .finally(() => {
        if (shouldUpdate) {
          setIsLoading(false);
        }
      });

    return () => {
      shouldUpdate = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#f3f6f8] px-5 py-10">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-700">
              UserDeck
            </p>
            <h1 className="mt-3 text-4xl font-bold text-slate-950">Profiles at a glance.</h1>
          </div>
          <button
            className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-700 hover:text-blue-800 disabled:cursor-not-allowed disabled:text-slate-400"
            type="button"
            disabled={isLoading}
            onClick={loadUsers}
          >
            Refresh users
          </button>
        </div>

        {isLoading && <Loader label="Loading users" />}
        {error && !isLoading && <ErrorState message={error} onRetry={loadUsers} />}
        {!isLoading && !error && <UserGrid users={users} />}
      </section>
    </main>
  );
}
