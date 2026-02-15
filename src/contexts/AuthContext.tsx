import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User, Order } from "@/types/store";
import { toast } from "sonner";

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
  authTab: "login" | "signup";
  setAuthTab: (tab: "login" | "signup") => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = "afrin_glow_users";
const SESSION_KEY = "afrin_glow_session";
const ORDERS_KEY = "afrin_glow_orders";

interface StoredUser extends User {
  password: string;
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const stored = localStorage.getItem(ORDERS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "signup">("login");

  useEffect(() => {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const getUsers = (): StoredUser[] => {
    try {
      const stored = localStorage.getItem(USERS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  };

  const signup = (name: string, email: string, password: string): boolean => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      toast.error("Email already registered!");
      return false;
    }
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    toast.success(`Welcome, ${name}! 🎉`);
    return true;
  };

  const login = (email: string, password: string): boolean => {
    // Hardcoded admin check
    if (email === "admin@afrin.com" && password === "1234567890") {
      const adminUser: User = {
        id: "admin-super-user",
        name: "Super Admin",
        email: "admin@afrin.com",
        role: "admin"
      };
      setUser(adminUser);
      toast.success("Welcome back, Super Admin! 👑");
      return true;
    }

    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      toast.error("Invalid email or password");
      return false;
    }
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    toast.success(`Welcome back, ${found.name}! 💜`);
    return true;
  };

  const logout = () => {
    setUser(null);
    toast.info("Logged out successfully");
  };

  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, signup, logout, orders, addOrder, isAuthOpen, setIsAuthOpen, authTab, setAuthTab }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
