import { useState, useEffect, useCallback } from 'react';

interface UnifiedUser {
  id: number;
  name: string;
  email?: string | null;
  avatar?: string | null;
  role: string;
  userType: 'oauth' | 'local';
}

export function useAuth() {
  const [user, setUser] = useState<UnifiedUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = useCallback(() => {
    const localUserStr = localStorage.getItem('local_user');
    if (localUserStr) {
      try {
        const localUser = JSON.parse(localUserStr);
        setUser({
          id: localUser.id,
          name: localUser.name || localUser.displayName || localUser.username,
          email: localUser.email,
          avatar: localUser.avatar,
          role: localUser.role || 'user',
          userType: 'local',
        });
        setIsLoading(false);
        return;
      } catch { /* ignore */ }
    }
    setUser(null);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const logout = useCallback(() => {
    localStorage.removeItem('local_user');
    setUser(null);
    window.location.href = '/';
  }, []);

  const isAdmin = user?.role === 'admin';

  return { user, isLoading, isAdmin, logout };
}
