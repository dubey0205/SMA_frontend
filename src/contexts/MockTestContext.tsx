import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';

export interface MockQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface MockTest {
  id: string;
  title: string;
  subject: string;
  classes: string[];
  durationMins: number;
  questions: MockQuestion[];
  published: boolean;
  createdAt: string;
}

export interface MockResult {
  id: string;
  testId: string;
  testTitle: string;
  subject: string;
  studentName: string;
  score: number;
  total: number;
  accuracy: number; // 0–100
  submittedAt: string;
}

interface MockTestContextType {
  tests: MockTest[];
  results: MockResult[];
  addTest: (test: Omit<MockTest, 'id' | 'createdAt'>) => void;
  updateTest: (id: string, updates: Partial<Omit<MockTest, 'id'>>) => void;
  removeTest: (id: string) => void;
  setPublished: (id: string, published: boolean) => void;
  submitAttempt: (testId: string, answers: number[], studentName: string) => MockResult | null;
  resultsForTest: (testId: string) => MockResult[];
}

const TESTS_KEY = 'vidyahive_mock_tests';
const RESULTS_KEY = 'vidyahive_mock_results';

const seedTests: MockTest[] = [
  {
    id: 'mt-seed-1',
    title: 'Algebra Basics Quiz',
    subject: 'Mathematics',
    classes: ['Grade 10'],
    durationMins: 15,
    published: true,
    createdAt: '2026-07-01T10:00:00Z',
    questions: [
      { id: 'q1', text: 'What is 7 × 8?', options: ['54', '56', '64', '49'], correctIndex: 1 },
      { id: 'q2', text: 'Solve: 2x + 6 = 14. x = ?', options: ['2', '3', '4', '5'], correctIndex: 2 },
      { id: 'q3', text: 'The value of 3² + 4² is', options: ['25', '49', '7', '12'], correctIndex: 0 },
      { id: 'q4', text: 'Which is a prime number?', options: ['9', '15', '21', '17'], correctIndex: 3 },
    ],
  },
  {
    id: 'mt-seed-2',
    title: 'General Science Check',
    subject: 'Science',
    classes: ['Grade 10', 'Grade 9'],
    durationMins: 10,
    published: true,
    createdAt: '2026-07-05T10:00:00Z',
    questions: [
      { id: 'q1', text: 'Water is made of hydrogen and …', options: ['Nitrogen', 'Oxygen', 'Carbon', 'Helium'], correctIndex: 1 },
      { id: 'q2', text: 'The powerhouse of the cell is the', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Membrane'], correctIndex: 2 },
      { id: 'q3', text: 'Speed of light is approximately', options: ['3×10⁸ m/s', '3×10⁵ m/s', '3×10⁶ m/s', '3×10³ m/s'], correctIndex: 0 },
    ],
  },
];

const load = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch { /* ignore */ }
  return fallback;
};

const MockTestContext = createContext<MockTestContextType | undefined>(undefined);

export const useMockTests = () => {
  const ctx = useContext(MockTestContext);
  if (!ctx) throw new Error('useMockTests must be used within a MockTestProvider');
  return ctx;
};

export const MockTestProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tests, setTests] = useState<MockTest[]>(() => load(TESTS_KEY, seedTests));
  const [results, setResults] = useState<MockResult[]>(() => load(RESULTS_KEY, []));

  useEffect(() => { try { localStorage.setItem(TESTS_KEY, JSON.stringify(tests)); } catch { /* ignore */ } }, [tests]);
  useEffect(() => { try { localStorage.setItem(RESULTS_KEY, JSON.stringify(results)); } catch { /* ignore */ } }, [results]);

  const addTest = useCallback((test: Omit<MockTest, 'id' | 'createdAt'>) => {
    setTests((prev) => [{ ...test, id: `mt-${Date.now()}`, createdAt: new Date().toISOString() }, ...prev]);
  }, []);

  const updateTest = useCallback((id: string, updates: Partial<Omit<MockTest, 'id'>>) => {
    setTests((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }, []);

  const removeTest = useCallback((id: string) => {
    setTests((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setPublished = useCallback((id: string, published: boolean) => {
    setTests((prev) => prev.map((t) => (t.id === id ? { ...t, published } : t)));
  }, []);

  const submitAttempt = useCallback((testId: string, answers: number[], studentName: string): MockResult | null => {
    let created: MockResult | null = null;
    setTests((prevTests) => {
      const test = prevTests.find((t) => t.id === testId);
      if (test) {
        const correct = test.questions.reduce((sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0), 0);
        const total = test.questions.length;
        created = {
          id: `mr-${Date.now()}`,
          testId,
          testTitle: test.title,
          subject: test.subject,
          studentName,
          score: correct,
          total,
          accuracy: total ? Math.round((correct / total) * 100) : 0,
          submittedAt: new Date().toISOString(),
        };
      }
      return prevTests;
    });
    if (created) setResults((prev) => [created as MockResult, ...prev]);
    return created;
  }, []);

  const resultsForTest = useCallback((testId: string) => results.filter((r) => r.testId === testId), [results]);

  const value = useMemo(
    () => ({ tests, results, addTest, updateTest, removeTest, setPublished, submitAttempt, resultsForTest }),
    [tests, results, addTest, updateTest, removeTest, setPublished, submitAttempt, resultsForTest],
  );

  return (
    <MockTestContext.Provider value={value}>
      {children}
    </MockTestContext.Provider>
  );
};
