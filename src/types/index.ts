export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export enum UserRole {
  ADMIN = 'admin',
  PRINCIPAL = 'principal',
  TEACHER = 'teacher',
  ACCOUNTANT = 'accountant',
  LIBRARIAN = 'librarian',
  PARENT = 'parent',
  STUDENT = 'student',
}

export interface Student extends User {
  studentId: string;
  grade: string;
  section: string;
  parentId: string;
  dateOfBirth: string;
  address: string;
  emergencyContact: string;
}

export interface Teacher extends User {
  teacherId: string;
  subjects: string[];
  classes: string[];
  qualification: string;
  experience: number;
}

export interface Parent extends User {
  parentId: string;
  children: string[];
  occupation: string;
  address: string;
}

export interface Class {
  id: string;
  name: string;
  grade: string;
  section: string;
  teacherId: string;
  students: string[];
  subjects: string[];
  schedule: ClassSchedule[];
}

export interface ClassSchedule {
  day: string;
  startTime: string;
  endTime: string;
  subject: string;
  room: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  description: string;
  credits: number;
}

export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: AttendanceStatus;
  markedBy: string;
  remarks?: string;
}

export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
  LATE = 'late',
  EXCUSED = 'excused',
}

export interface Exam {
  id: string;
  title: string;
  subject: string;
  classId: string;
  date: string;
  duration: number;
  totalMarks: number;
  description: string;
  isActive: boolean;
}

export interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  marks: number;
  totalMarks: number;
  percentage: number;
  grade: string;
  remarks?: string;
  submittedAt: string;
}

export interface Fee {
  id: string;
  studentId: string;
  type: FeeType;
  amount: number;
  dueDate: string;
  status: FeeStatus;
  description: string;
  academicYear: string;
}

export enum FeeType {
  TUITION = 'tuition',
  TRANSPORT = 'transport',
  LIBRARY = 'library',
  LABORATORY = 'laboratory',
  MISCELLANEOUS = 'miscellaneous',
}

export enum FeeStatus {
  PENDING = 'pending',
  PAID = 'paid',
  OVERDUE = 'overdue',
  PARTIAL = 'partial',
}

export interface Payment {
  id: string;
  feeId: string;
  studentId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  transactionId: string;
  paymentDate: string;
  receiptNumber: string;
  status: PaymentStatus;
}

export enum PaymentMethod {
  CASH = 'cash',
  CARD = 'card',
  BANK_TRANSFER = 'bank_transfer',
  ONLINE = 'online',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}

export enum NotificationType {
  INFO = 'info',
  SUCCESS = 'success',
  WARNING = 'warning',
  ERROR = 'error',
  ANNOUNCEMENT = 'announcement',
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  subject: string;
  content: string;
  isRead: boolean;
  createdAt: string;
  attachments?: string[];
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  classId: string;
  dueDate: string;
  totalMarks: number;
  createdBy: string;
  createdAt: string;
  attachments?: string[];
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedAt: string;
  marks?: number;
  feedback?: string;
  attachments?: string[];
  status: SubmissionStatus;
}

export enum SubmissionStatus {
  SUBMITTED = 'submitted',
  GRADED = 'graded',
  LATE = 'late',
  NOT_SUBMITTED = 'not_submitted',
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  attendanceRate: number;
  feeCollection: number;
  pendingFees: number;
  upcomingExams: number;
  recentActivities: Activity[];
}

export interface Activity {
  id: string;
  type: string;
  description: string;
  timestamp: string;
  userId: string;
  metadata?: Record<string, unknown>;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string[];
    borderColor?: string[];
    borderWidth?: number;
  }[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
} 

export enum CertificateStatus {
  DRAFT = 'draft',
  PENDING_APPROVAL = 'pending_approval',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export interface Certificate {
  id: string;
  title: string;
  description: string;
  studentId: string;
  studentName: string;
  studentEmail?: string;
  className: string;
  issuedBy: string;
  issuedByName: string;
  issuedOn: string;
  status: CertificateStatus;
  approvedBy?: string;
  approvedByName?: string;
  approvedOn?: string;
  rejectionReason?: string;
  templateName?: string;
  templateUrl?: string;
  notes?: string;
}

export interface CertificateRequestInput {
  title: string;
  description: string;
  studentId: string;
  studentName: string;
  studentEmail?: string;
  className: string;
  notes?: string;
}