import { createContext, useContext } from "react";

export type User = { id: string; name: string; email: string };

export const UserContext = createContext<User | null>(null);

export function useUser() {
  const user = useContext(UserContext);
  if (!user) throw new Error("useUser needs a logged-in user");
  return user;
}
