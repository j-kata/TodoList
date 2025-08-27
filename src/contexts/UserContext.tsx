import { createContext, useState, type ReactNode } from 'react';
import { defaultUser, type User } from '../types/User';

type UserContextType = {
  user: User;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

const UserProvider = ({ children }: UserProviderProps) => {
  const [user] = useState(defaultUser);

  return (
    <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>
  );
};

export { UserContext, UserProvider };
