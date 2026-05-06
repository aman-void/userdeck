export interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
  location: string;
}

export interface UserApiName {
  title?: string | null;
  first?: string | null;
  last?: string | null;
}

export interface UserApiPicture {
  large?: string | null;
  medium?: string | null;
  thumbnail?: string | null;
}

export interface UserApiLocation {
  city?: string | null;
  state?: string | null;
  country?: string | null;
}

export interface UserApiLogin {
  uuid?: string | null;
}

export interface UserApiItem {
  _id?: string | null;
  id?: string | number | null;
  name?: UserApiName | null;
  picture?: UserApiPicture | null;
  email?: string | null;
  location?: UserApiLocation | null;
  login?: UserApiLogin | null;
}

export interface UsersApiResponse {
  data?: {
    data?: UserApiItem[] | null;
  } | UserApiItem[] | null;
  message?: string;
  success?: boolean;
}
