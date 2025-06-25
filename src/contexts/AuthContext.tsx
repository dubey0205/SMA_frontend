import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../types/index';
import { UserRole } from '../types/index';
import type { ReactNode } from 'react';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: RegisterData) => Promise<boolean>;
  loading: boolean;
  hasPermission: (permission: string) => boolean;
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

// Mock user data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@school.com',
    firstName: 'John',
    lastName: 'Admin',
    role: UserRole.ADMIN,
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    email: 'teacher@school.com',
    firstName: 'Sarah',
    lastName: 'Teacher',
    role: UserRole.TEACHER,
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    email: 'parent@school.com',
    firstName: 'Mike',
    lastName: 'Parent',
    role: UserRole.PARENT,
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    email: 'student@school.com',
    firstName: 'Emma',
    lastName: 'Student',
    role: UserRole.STUDENT,
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const foundUser = mockUsers.find(u => u.email === email);
      if (foundUser && password === 'password') { // Simple mock validation
        setUser(foundUser);
        localStorage.setItem('user', JSON.stringify(foundUser));
        setLoading(false);
        return true;
      }
      setLoading(false);
      return false;
    } catch (error) {
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: userData.role,
        phone: userData.phone,
        isActive: true,
        createdAt: new Date().toISOString(),
      };
      
      mockUsers.push(newUser);
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      setLoading(false);
      return true;
    } catch (error) {
      setLoading(false);
      return false;
    }
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    
    // Define role-based permissions
    const permissions: Record<UserRole, string[]> = {
      [UserRole.ADMIN]: ['all'],
      [UserRole.TEACHER]: ['manage_classes', 'manage_attendance', 'manage_grades', 'view_students'],
      [UserRole.PARENT]: ['view_child_info', 'view_grades', 'manage_payments', 'view_attendance'],
      [UserRole.STUDENT]: ['view_grades', 'view_attendance', 'submit_assignments', 'view_schedule'],
    };
    
    const userPermissions = permissions[user.role];
    return userPermissions.includes('all') || userPermissions.includes(permission);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    register,
    loading,
    hasPermission,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 