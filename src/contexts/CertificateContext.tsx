import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { Certificate, CertificateRequestInput } from '../types';
import { CertificateStatus } from '../types';

interface ApproverInfo {
  id: string;
  name: string;
}

interface TeacherInfo {
  id: string;
  name: string;
}

interface CertificateContextType {
  certificates: Certificate[];
  issueCertificate: (input: CertificateRequestInput, teacher: TeacherInfo) => void;
  approveCertificate: (
    certificateId: string,
    approver: ApproverInfo,
    template?: { templateName?: string; templateUrl?: string }
  ) => void;
  rejectCertificate: (certificateId: string, reason: string, approver: ApproverInfo) => void;
}

const CertificateContext = createContext<CertificateContextType | undefined>(undefined);

export const useCertificates = (): CertificateContextType => {
  const context = useContext(CertificateContext);
  if (!context) {
    throw new Error('useCertificates must be used within a CertificateProvider');
  }
  return context;
};

const initialCertificates: Certificate[] = [
  {
    id: 'cert-1001',
    title: 'Science Fair Champion',
    description: 'Awarded for outstanding performance during the 2024 Annual Science Fair.',
    studentId: '4',
    studentName: 'Emma Student',
    studentEmail: 'student@school.com',
    className: 'Grade 10A',
    issuedBy: '2',
    issuedByName: 'Sarah Teacher',
    issuedOn: new Date('2026-12-10').toISOString(),
    status: CertificateStatus.APPROVED,
    approvedBy: '1',
    approvedByName: 'John Admin',
    approvedOn: new Date('2026-12-12').toISOString(),
    templateName: 'Science Fair Certificate',
    templateUrl: 'https://example.com/templates/science-fair.pdf',
    notes: 'Certificate delivered to student portal.',
  },
  {
    id: 'cert-1002',
    title: 'Mathematics Excellence',
    description: 'Consistent top performance in mathematics assessments throughout the term.',
    studentId: 'stu-105',
    studentName: 'Michael Green',
    className: 'Grade 9B',
    issuedBy: '2',
    issuedByName: 'Sarah Teacher',
    issuedOn: new Date().toISOString(),
    status: CertificateStatus.PENDING_APPROVAL,
  },
];

interface CertificateProviderProps {
  children: ReactNode;
}

export const CertificateProvider: React.FC<CertificateProviderProps> = ({ children }) => {
  const [certificates, setCertificates] = useState<Certificate[]>(initialCertificates);

  const issueCertificate = useCallback(
    (input: CertificateRequestInput, teacher: TeacherInfo) => {
      const newCertificate: Certificate = {
        id: `cert-${Date.now()}`,
        title: input.title.trim(),
        description: input.description.trim(),
        studentId: input.studentId.trim(),
        studentName: input.studentName.trim(),
        studentEmail: input.studentEmail?.trim() || undefined,
        className: input.className.trim(),
        issuedBy: teacher.id,
        issuedByName: teacher.name,
        issuedOn: new Date().toISOString(),
        status: CertificateStatus.PENDING_APPROVAL,
        notes: input.notes,
      };

      setCertificates((prev) => [newCertificate, ...prev]);
    },
    []
  );

  const approveCertificate = useCallback(
    (
      certificateId: string,
      approver: ApproverInfo,
      template?: { templateName?: string; templateUrl?: string }
    ) => {
      setCertificates((prev) =>
        prev.map((certificate) =>
          certificate.id === certificateId
            ? {
                ...certificate,
                status: CertificateStatus.APPROVED,
                approvedBy: approver.id,
                approvedByName: approver.name,
                approvedOn: new Date().toISOString(),
                rejectionReason: undefined,
                templateName: template?.templateName?.trim() || certificate.templateName,
                templateUrl: template?.templateUrl?.trim() || certificate.templateUrl,
              }
            : certificate
        )
      );
    },
    []
  );

  const rejectCertificate = useCallback(
    (certificateId: string, reason: string, approver: ApproverInfo) => {
      setCertificates((prev) =>
        prev.map((certificate) =>
          certificate.id === certificateId
            ? {
                ...certificate,
                status: CertificateStatus.REJECTED,
                approvedBy: approver.id,
                approvedByName: approver.name,
                approvedOn: new Date().toISOString(),
                rejectionReason: reason.trim(),
              }
            : certificate
        )
      );
    },
    []
  );

  const contextValue = useMemo(
    () => ({
      certificates,
      issueCertificate,
      approveCertificate,
      rejectCertificate,
    }),
    [approveCertificate, certificates, issueCertificate, rejectCertificate]
  );

  return (
    <CertificateContext.Provider value={contextValue}>
      {children}
    </CertificateContext.Provider>
  );
};

