import type { UserApiItem, UserProfile, UsersApiResponse } from "../types/user";

const USERS_ENDPOINT = "https://api.freeapi.app/api/v1/public/randomusers";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

function extractItems(response: UsersApiResponse): UserApiItem[] {
  if (Array.isArray(response.data)) {
    return response.data;
  }

  if (response.data && !Array.isArray(response.data) && Array.isArray(response.data.data)) {
    return response.data.data;
  }

  return [];
}

function formatName(user: UserApiItem): string {
  const parts = [user.name?.title, user.name?.first, user.name?.last]
    .map((part) => getString(part))
    .filter((part): part is string => Boolean(part));

  return parts.length > 0 ? parts.join(" ") : "Unnamed user";
}

function formatLocation(user: UserApiItem): string {
  const parts = [user.location?.city, user.location?.state, user.location?.country]
    .map((part) => getString(part))
    .filter((part): part is string => Boolean(part));

  return parts.length > 0 ? parts.join(", ") : "Location unavailable";
}

function normalizeUser(user: UserApiItem, index: number): UserProfile | null {
  const email = getString(user.email);
  const avatarUrl =
    getString(user.picture?.large) ??
    getString(user.picture?.medium) ??
    getString(user.picture?.thumbnail);

  if (!email || !avatarUrl) {
    return null;
  }

  return {
    id: getString(user._id) ?? getString(user.id) ?? getString(user.login?.uuid) ?? `user-${index}`,
    name: formatName(user),
    avatarUrl,
    email,
    location: formatLocation(user),
  };
}

export async function fetchUsers(): Promise<UserProfile[]> {
  const response = await fetch(USERS_ENDPOINT);

  if (!response.ok) {
    throw new Error("Unable to load users. Please try again.");
  }

  const json: unknown = await response.json();

  if (!isRecord(json)) {
    throw new Error("The users response was not valid.");
  }

  const items = extractItems(json as UsersApiResponse);
  return items
    .map((item, index) => normalizeUser(item, index))
    .filter((user): user is UserProfile => user !== null);
}
