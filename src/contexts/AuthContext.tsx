import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { User } from '../types/index';
import { UserRole } from '../types/index';
import { roleHasPermission } from '../config/permissions';
import { apiClient } from '../services/http/apiClient';
import { authToken } from '../services/http/authToken';
import type { ReactNode } from 'react';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  register: (userData: RegisterData) => Promise<{ success: boolean; error?: string }>;
  loading: boolean;
  hasPermission: (permission: string) => boolean;
  refreshUser: () => Promise<void>;
  updateUserProfile: (updates: Partial<User>) => Promise<boolean>;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

// Enhanced mock user data with more realistic structure
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@school.com',
    firstName: 'John',
    lastName: 'Admin',
    role: UserRole.ADMIN,
    isActive: true,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  },
  {
    id: '2',
    email: 'teacher@school.com',
    firstName: 'Sarah',
    lastName: 'Teacher',
    role: UserRole.TEACHER,
    isActive: true,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  },
  {
    id: '3',
    email: 'parent@school.com',
    firstName: 'Mike',
    lastName: 'Parent',
    role: UserRole.PARENT,
    isActive: true,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  },
  {
    id: '4',
    email: 'student@school.com',
    firstName: 'Emma',
    lastName: 'Student',
    role: UserRole.STUDENT,
    isActive: true,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  },
  {
    id: '5',
    email: 'principal@school.com',
    firstName: 'Patricia',
    lastName: 'Principal',
    role: UserRole.PRINCIPAL,
    isActive: true,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  },
  {
    id: '6',
    email: 'accountant@school.com',
    firstName: 'Alan',
    lastName: 'Accountant',
    role: UserRole.ACCOUNTANT,
    isActive: true,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  },
  {
    id: '7',
    email: 'librarian@school.com',
    firstName: 'Linda',
    lastName: 'Librarian',
    role: UserRole.LIBRARIAN,
    isActive: true,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  },
];

/**
 * Map a backend role to the role this UI already uses.
 * FD-001 renamed the platform role `parent` → `guardian`; the frontend still
 * uses PARENT everywhere, so we translate at this boundary and leave every
 * screen untouched (the frontend role migration is a separate, pending change).
 */
const backendRoleToUiRole = (role: string): UserRole => {
  if (role === 'guardian') return UserRole.PARENT;
  return (Object.values(UserRole) as string[]).includes(role) ? (role as UserRole) : UserRole.STUDENT;
};

/**
 * Attempt a real backend sign-in. Returns the signed-in user on success, or
 * null so the caller can fall back to the existing mock sign-in.
 */
async function tryBackendLogin(email: string, password: string): Promise<User | null> {
  try {
    const res = await apiClient.post<{ token: string; user: BackendUser }>('/auth/login', { email, password });
    const { token, user } = res.data;
    authToken.set(token);
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: backendRoleToUiRole(user.role),
      isActive: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };
  } catch {
    // Unknown account, wrong password, or backend unavailable → use mock auth.
    authToken.clear();
    return null;
  }
}

interface BackendUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
    const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('authToken');
        
        if (storedUser && storedToken) {
          // In a real app, you'd validate the token with the server
          const userData = JSON.parse(storedUser);
          setUser(userData);
    }
      } catch (error) {
        console.error('Error initializing auth:', error);
        // Clear invalid data
        localStorage.removeItem('user');
        localStorage.removeItem('authToken');
      } finally {
    setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Enhanced login with better error handling.
  //
  // Admission integration: sign-in additionally obtains a REAL backend session
  // token so authenticated admission calls work. Crucially, the signed-in user
  // identity still comes from the existing mock user whenever one matches, so
  // every other (still mocked) feature — which keys off these ids — behaves
  // byte-for-byte as before. Only accounts the mock set does not have (e.g. the
  // backend's guardian account) fall back to the backend's own profile.
  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      const backendUser = await tryBackendLogin(email, password);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const foundUser = mockUsers.find(u => u.email === email);

      if (!foundUser) {
        // Not a mock account — accept it only if the backend authenticated it.
        if (backendUser) {
          setUser(backendUser);
          localStorage.setItem('user', JSON.stringify(backendUser));
          localStorage.setItem('authToken', 'backend');
          return { success: true };
        }
        return { success: false, error: 'User not found' };
      }
      
      if (!foundUser.isActive) {
        return { success: false, error: 'Account is deactivated' };
      }
      
      if (password !== 'password') { // Simple mock validation
        return { success: false, error: 'Invalid password' };
      }

      // Update last login
      const updatedUser = {
        ...foundUser,
        lastLogin: new Date().toISOString(),
      };

      // Generate mock token
      const mockToken = `mock_token_${Date.now()}`;
      
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      localStorage.setItem('authToken', mockToken);
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'An unexpected error occurred' };
    } finally {
      setLoading(false);
    }
  }, []);

  // Enhanced logout
  const logout = useCallback(() => {
    setUser(null);
    authToken.clear();
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('isLoggedIn');
  }, []);

  // Enhanced register
  const register = useCallback(async (userData: RegisterData): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if user already exists
      const existingUser = mockUsers.find(u => u.email === userData.email);
      if (existingUser) {
        return { success: false, error: 'User with this email already exists' };
      }
      
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: userData.role,
        phone: userData.phone,
        isActive: true,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };
      
      mockUsers.push(newUser);
      
      // Generate mock token
      const mockToken = `mock_token_${Date.now()}`;
      
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('authToken', mockToken);
      
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'An unexpected error occurred' };
    } finally {
      setLoading(false);
    }
  }, []);

  // Enhanced permission checking (reads the central permission matrix)
  const hasPermission = useCallback((permission: string): boolean => {
    if (!user) return false;
    return roleHasPermission(user.role, permission);
  }, [user]);

  // Refresh user data
  const refreshUser = useCallback(async (): Promise<void> => {
    if (!user) return;
    
    try {
      // In a real app, you'd fetch fresh user data from the server
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  }, [user]);

  // Update user profile
  const updateUserProfile = useCallback(async (updates: Partial<User>): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update in mock data
      const userIndex = mockUsers.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
        mockUsers[userIndex] = updatedUser;
      }
      
      return true;
    } catch (error) {
      console.error('Error updating profile:', error);
      return false;
    }
  }, [user]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      logout,
      register,
      loading,
      hasPermission,
      refreshUser,
      updateUserProfile,
    }),
    [user, login, logout, register, loading, hasPermission, refreshUser, updateUserProfile],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 