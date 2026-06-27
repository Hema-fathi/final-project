/* eslint-disable @typescript-eslint/no-explicit-any */
import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { toast } from 'sonner';
import { tokenStorage } from '@/lib/token-storage';
import type { UserInfoDto } from '@/types/api/auth';

export type Role = 'Admin' | 'Instructor' | 'Student' | string;

interface AppContextType {
  cartItems: any[];
  handleAddToCart: (course: any) => void;
  handleRemoveFromCart: (id: string) => void;
  handleCheckout: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (loggedIn: boolean) => void;
  userName: string;
  setUserName: (name: string) => void;
  userRoles: Role[];
  userId: string | null;
  hasRole: (role: Role) => boolean;
  hasAnyRole: (roles: Role[]) => boolean;
  coursesList: any[];
  setCoursesList: (courses: any[]) => void;
  globalToast: string | null;
  displayToast: (msg: string) => void;
  handleLogout: () => void;
  handleLoginSuccess: (user: UserInfoDto) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}

export default function AppProvider({ children }: { children: ReactNode }) {
  // Read tokens synchronously so the FIRST render already knows auth state.
  // This prevents ProtectedRoute from redirecting before useEffect runs.
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const token = tokenStorage.getAccessToken();
    const user = tokenStorage.getUserInfo();
    return !!(token && user);
  });
  const [userName, setUserName] = useState(() => {
    const user = tokenStorage.getUserInfo();
    return user?.fullName || user?.email || '';
  });
  const [userRoles, setUserRoles] = useState<Role[]>(() => {
    const user = tokenStorage.getUserInfo();
    return user?.roles || [];
  });
  const [userId, setUserId] = useState<string | null>(() => {
    const user = tokenStorage.getUserInfo();
    return user?.id || null;
  });
  const [cartOpen, setCartOpen] = useState(false);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setUserName('');
    setUserRoles([]);
    setUserId(null);
  }, []);

  const handleLoginSuccess = useCallback((user: UserInfoDto) => {
    setIsLoggedIn(true);
    setUserName(user.fullName || user.email);
    setUserRoles(user.roles || []);
    setUserId(user.id);
  }, []);

  const hasRole = useCallback((role: Role) => {
    return userRoles.includes(role);
  }, [userRoles]);

  const hasAnyRole = useCallback((roles: Role[]) => {
    return roles.some((r) => userRoles.includes(r));
  }, [userRoles]);

  const value: AppContextType = {
    cartItems: [],
    handleAddToCart: () => {},
    handleRemoveFromCart: () => {},
    handleCheckout: () => {},
    cartOpen,
    setCartOpen,
    isLoggedIn,
    setIsLoggedIn,
    userName,
    setUserName,
    userRoles,
    userId,
    hasRole,
    hasAnyRole,
    coursesList: [],
    setCoursesList: () => {},
    globalToast: null,
    displayToast: (msg: string) => { toast.success(msg); },
    handleLogout,
    handleLoginSuccess,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

