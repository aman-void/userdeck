import type { UserProfile } from "../types/user";
import { UserCard } from "./UserCard";

interface UserGridProps {
  users: UserProfile[];
}

export function UserGrid({ users }: UserGridProps) {
  if (users.length === 0) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-slate-600">
        No users are available right now.
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
