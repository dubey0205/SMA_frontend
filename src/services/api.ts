import type { 
  User, 
  Student, 
  Teacher, 
  Parent, 
  Class, 
  Subject, 
  Attendance, 
  Exam, 
  ExamResult, 
  Fee, 
  Payment, 
  Assignment, 
  AssignmentSubmission,
  Notification,
  Message,
  DashboardStats,
  ApiResponse,
  PaginationParams,
  PaginatedResponse
} from '../types';
import { UserRole } from '../types';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';
const API_TIMEOUT = 10000; // 10 seconds

// Request timeout utility
const timeout = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Enhanced fetch wrapper with timeout and error handling
async function apiRequest<T>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const token = localStorage.getItem('authToken');
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        return { success: false, error: 'Request timeout' };
      }
      return { success: false, error: error.message };
    }
    return { success: false, error: 'An unexpected error occurred' };
  }
}

// Mock data for development (replace with actual API calls)
const mockData = {
  users: [
    {
      id: '1',
      email: 'admin@school.com',
      firstName: 'John',
      lastName: 'Admin',
      role: UserRole.ADMIN,
      isActive: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    } as User,
    {
      id: '2',
      email: 'teacher@school.com',
      firstName: 'Sarah',
      lastName: 'Teacher',
      role: UserRole.TEACHER,
      isActive: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    } as User,
  ],
  students: [
    {
      id: '1',
      email: 'student@school.com',
      firstName: 'Emma',
      lastName: 'Student',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: new Date().toISOString(),
      studentId: 'STU001',
      grade: '10',
      section: 'A',
      parentId: '1',
      dateOfBirth: '2008-05-15',
      address: '123 Student St, City',
      emergencyContact: '+1234567890',
    },
  ],
  classes: [
    {
      id: '1',
      name: 'Mathematics 10A',
      grade: '10',
      section: 'A',
      teacherId: '2',
      students: ['1'],
      subjects: ['math'],
      schedule: [
        {
          day: 'Monday',
          startTime: '09:00',
          endTime: '10:00',
          subject: 'Mathematics',
          room: 'Room 101',
        },
      ],
    },
  ],
};

// Authentication API
export const authAPI = {
  login: async (email: string, password: string): Promise<ApiResponse<User>> => {
    // Simulate API delay
    await timeout(1000);
    
    const user = mockData.users.find(u => u.email === email);
    if (!user || password !== 'password') {
      return { success: false, error: 'Invalid credentials' };
    }
    
    return { success: true, data: user };
  },

  register: async (userData: any): Promise<ApiResponse<User>> => {
    await timeout(1000);
    
    const existingUser = mockData.users.find(u => u.email === userData.email);
    if (existingUser) {
      return { success: false, error: 'User already exists' };
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      ...userData,
      isActive: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };
    
    mockData.users.push(newUser);
    return { success: true, data: newUser };
  },

  refreshToken: async (): Promise<ApiResponse<{ token: string }>> => {
    await timeout(500);
    return { success: true, data: { token: `new_token_${Date.now()}` } };
  },
};

// User Management API
export const userAPI = {
  getUsers: async (params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<User>>> => {
    await timeout(800);
    
    let users = [...mockData.users];
    
    if (params?.search) {
      users = users.filter(user => 
        user.firstName.toLowerCase().includes(params.search!.toLowerCase()) ||
        user.lastName.toLowerCase().includes(params.search!.toLowerCase()) ||
        user.email.toLowerCase().includes(params.search!.toLowerCase())
      );
    }
    
    const total = users.length;
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    return {
      success: true,
      data: {
        data: users.slice(startIndex, endIndex),
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  getUserById: async (id: string): Promise<ApiResponse<User>> => {
    await timeout(500);
    
    const user = mockData.users.find(u => u.id === id);
    if (!user) {
      return { success: false, error: 'User not found' };
    }
    
    return { success: true, data: user };
  },

  updateUser: async (id: string, updates: Partial<User>): Promise<ApiResponse<User>> => {
    await timeout(800);
    
    const userIndex = mockData.users.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return { success: false, error: 'User not found' };
    }
    
    mockData.users[userIndex] = { ...mockData.users[userIndex], ...updates };
    return { success: true, data: mockData.users[userIndex] };
  },

  deleteUser: async (id: string): Promise<ApiResponse<void>> => {
    await timeout(500);
    
    const userIndex = mockData.users.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return { success: false, error: 'User not found' };
    }
    
    mockData.users.splice(userIndex, 1);
    return { success: true };
  },
};

// Student Management API
export const studentAPI = {
  getStudents: async (params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<Student>>> => {
    await timeout(800);
    
    let students = [...mockData.students];
    
    if (params?.search) {
      students = students.filter(student => 
        student.firstName.toLowerCase().includes(params.search!.toLowerCase()) ||
        student.lastName.toLowerCase().includes(params.search!.toLowerCase()) ||
        student.studentId.toLowerCase().includes(params.search!.toLowerCase())
      );
    }
    
    const total = students.length;
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    return {
      success: true,
      data: {
        data: students.slice(startIndex, endIndex),
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  getStudentById: async (id: string): Promise<ApiResponse<Student>> => {
    await timeout(500);
    
    const student = mockData.students.find(s => s.id === id);
    if (!student) {
      return { success: false, error: 'Student not found' };
    }
    
    return { success: true, data: student };
  },

  createStudent: async (studentData: Omit<Student, 'id' | 'createdAt'>): Promise<ApiResponse<Student>> => {
    await timeout(1000);
    
    const newStudent: Student = {
      id: Date.now().toString(),
      ...studentData,
      createdAt: new Date().toISOString(),
    };
    
    mockData.students.push(newStudent);
    return { success: true, data: newStudent };
  },

  updateStudent: async (id: string, updates: Partial<Student>): Promise<ApiResponse<Student>> => {
    await timeout(800);
    
    const studentIndex = mockData.students.findIndex(s => s.id === id);
    if (studentIndex === -1) {
      return { success: false, error: 'Student not found' };
    }
    
    mockData.students[studentIndex] = { ...mockData.students[studentIndex], ...updates };
    return { success: true, data: mockData.students[studentIndex] };
  },
};

// Class Management API
export const classAPI = {
  getClasses: async (params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<Class>>> => {
    await timeout(800);
    
    let classes = [...mockData.classes];
    
    if (params?.search) {
      classes = classes.filter(cls => 
        cls.name.toLowerCase().includes(params.search!.toLowerCase()) ||
        cls.grade.toLowerCase().includes(params.search!.toLowerCase())
      );
    }
    
    const total = classes.length;
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    return {
      success: true,
      data: {
        data: classes.slice(startIndex, endIndex),
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  getClassById: async (id: string): Promise<ApiResponse<Class>> => {
    await timeout(500);
    
    const cls = mockData.classes.find(c => c.id === id);
    if (!cls) {
      return { success: false, error: 'Class not found' };
    }
    
    return { success: true, data: cls };
  },
};

// Dashboard API
export const dashboardAPI = {
  getStats: async (): Promise<ApiResponse<DashboardStats>> => {
    await timeout(1000);
    
    const stats: DashboardStats = {
      totalStudents: 1234,
      totalTeachers: 89,
      totalClasses: 45,
      attendanceRate: 94.2,
      feeCollection: 275000,
      pendingFees: 15000,
      upcomingExams: 8,
      recentActivities: [
        {
          id: '1',
          type: 'New Student',
          description: 'Emma Johnson enrolled in Grade 10',
          timestamp: new Date().toISOString(),
          userId: '1',
        },
        {
          id: '2',
          type: 'Fee Payment',
          description: 'Payment received from Mike Smith',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          userId: '2',
        },
      ],
    };
    
    return { success: true, data: stats };
  },
};

// Analytics API
export const analyticsAPI = {
  getAttendanceData: async (startDate: string, endDate: string): Promise<ApiResponse<any[]>> => {
    await timeout(800);
    
    const data = [
      { month: 'Jan', present: 95, absent: 5 },
      { month: 'Feb', present: 92, absent: 8 },
      { month: 'Mar', present: 88, absent: 12 },
      { month: 'Apr', present: 94, absent: 6 },
      { month: 'May', present: 91, absent: 9 },
      { month: 'Jun', present: 96, absent: 4 },
    ];
    
    return { success: true, data };
  },

  getGradeDistribution: async (): Promise<ApiResponse<any[]>> => {
    await timeout(500);
    
    const data = [
      { name: 'A+', value: 25, color: '#10b981' },
      { name: 'A', value: 35, color: '#1E40AF' },
      { name: 'B+', value: 20, color: '#3B82F6' },
      { name: 'B', value: 15, color: '#60A5FA' },
      { name: 'C', value: 5, color: '#6B7280' },
    ];
    
    return { success: true, data };
  },
};

// Export all APIs
export const api = {
  auth: authAPI,
  users: userAPI,
  students: studentAPI,
  classes: classAPI,
  dashboard: dashboardAPI,
  analytics: analyticsAPI,
};

export default api; 