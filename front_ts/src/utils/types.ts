export interface user {
  name: string;
  email?: string;
  password: string;
  role?: string;
  route?: string;
}
export interface tokenResponse {
  token: string;
}
