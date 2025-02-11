import User from "./user";

export default interface UserState {
  user: User | null;
  isAuthenticated: boolean;
}