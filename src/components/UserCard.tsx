import type { UserProfile } from "../types/user";

interface UserCardProps {
  user: UserProfile;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center gap-4">
        <img
          className="h-20 w-20 rounded-full border-4 border-slate-100 object-cover"
          src={user.avatarUrl}
          alt={user.name}
        />
        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold text-slate-950">{user.name}</h2>
          <p className="mt-1 truncate text-sm text-blue-700">{user.email}</p>
        </div>
      </div>
      <p className="mt-5 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-600">
        {user.location}
      </p>
    </article>
  );
}
