import { BaseService } from './base/BaseService';
import type { ApiEnvelope, ListQuery } from './http/types';
import type { TenantContext } from '../shared/types/tenant';

/**
 * StudentService — EXAMPLE service demonstrating the pattern (see README).
 *
 * It is intentionally NOT yet consumed by any screen — Phase 0 only builds the
 * seam. In Phase 2, `StudentList` will call `studentService.list()` instead of
 * owning an inline mock array, with zero visual change.
 *
 * The mock branch returns data shaped like the backend `admission` module so
 * the swap to `useMock=false` is transparent.
 */
export interface StudentDTO {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  grade: string;
  section: string;
  status: string;
}

const MOCK_STUDENTS: StudentDTO[] = [
  { id: 'stu-0001', firstName: 'Aanya', lastName: 'Sharma', email: 'aanya@demo.school', studentId: 'S-0001', grade: '8', section: 'A', status: 'active' },
  { id: 'stu-0002', firstName: 'Arjun', lastName: 'Sharma', email: 'arjun@demo.school', studentId: 'S-0002', grade: '5', section: 'B', status: 'active' },
];

class StudentService extends BaseService {
  /** List students for the current tenant. */
  list(query: ListQuery = {}, tenant?: TenantContext): Promise<ApiEnvelope<StudentDTO[]>> {
    return this.resolve(
      () =>
        this.delay(
          this.envelope(MOCK_STUDENTS, 'Students fetched', {
            pagination: {
              page: 1,
              limit: MOCK_STUDENTS.length,
              total: MOCK_STUDENTS.length,
              totalPages: 1,
              hasNext: false,
              hasPrev: false,
            },
          }),
        ),
      () => this.client.get<StudentDTO[]>('/admission/students', { tenant, query }),
    );
  }

  /** Fetch one student by id. */
  getById(id: string, tenant?: TenantContext): Promise<ApiEnvelope<StudentDTO | null>> {
    return this.resolve(
      () => this.delay(this.envelope(MOCK_STUDENTS.find((s) => s.id === id) ?? null, 'Student fetched')),
      () => this.client.get<StudentDTO | null>(`/admission/students/${id}`, { tenant }),
    );
  }
}

export const studentService = new StudentService();
