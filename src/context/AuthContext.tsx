import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "../services/api";
import type { User } from "../types/chat";

interface AuthContextShape {
  currentUser: User | null;
  users: User[];
  loading: boolean;
  login: (username: string, email: string) => Promise<User>;
  logout: () => void;
  refreshUsers: () => Promise<void>;
}

const AuthContext = createContext<AuthContextShape | undefined>(undefined);

const STORAGE_KEY = "chat-current-user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshUsers = async () => {
    const response = await api.get<User[]>("/users");
    setUsers(response.data);
  };

  useEffect(() => {
    const initialize = async () => {
      const storedUser = localStorage.getItem(STORAGE_KEY);
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser) as User);
      }

      try {
        await refreshUsers();
      } finally {
        setLoading(false);
      }
    };

    void initialize();
  }, []);

  const login = async (username: string, email: string) => {
    const response = await api.post<User>("/users", { username, email });
    setCurrentUser(response.data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(response.data));
    await refreshUsers();
    return response.data;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = useMemo(
    () => ({ currentUser, users, loading, login, logout, refreshUsers }),
    [currentUser, users, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
