
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { Session, Class, Student, PaymentDetails, PaymentStatus } from '../types';

// --- MOCK DATA ---
const initialStudents: Student[] = [
    { id: 's1', name: 'Alice Johnson', parentId: 'p1', totalFee: 1200, paidAmount: 1200, paymentStatus: PaymentStatus.Paid },
    { id: 's2', name: 'Bob Williams', parentId: 'p2', totalFee: 1200, paidAmount: 600, paymentStatus: PaymentStatus.PartiallyPaid },
    { id: 's3', name: 'Charlie Brown', parentId: 'p3', totalFee: 1200, paidAmount: 0, paymentStatus: PaymentStatus.Unpaid },
    { id: 's4', name: 'Diana Miller', parentId: 'p4', totalFee: 1200, paidAmount: 1200, paymentStatus: PaymentStatus.Paid },
];

const initialClasses: Class[] = [
    { id: 'c1', name: 'Mathematics Grade 5', students: initialStudents },
    { id: 'c2', name: 'Physics Grade 5', students: [
        { id: 's5', name: 'Eve Davis', parentId: 'p5', totalFee: 1500, paidAmount: 0, paymentStatus: PaymentStatus.Unpaid },
        { id: 's6', name: 'Frank White', parentId: 'p6', totalFee: 1500, paidAmount: 1500, paymentStatus: PaymentStatus.Paid },
    ]},
];

const initialSessions: Session[] = [
    { id: 'ses1', name: 'Year 2024', classes: initialClasses },
    { id: 'ses2', name: 'Summer Camp 2024', classes: [
        { id: 'c3', name: 'Creative Writing', students: [
             { id: 's7', name: 'Grace Hall', parentId: 'p7', totalFee: 800, paidAmount: 800, paymentStatus: PaymentStatus.Paid },
        ]}
    ]},
];
// --- END MOCK DATA ---

interface TuitionDataContextType {
  sessions: Session[];
  paymentDetails: PaymentDetails;
  addSession: (name: string) => void;
  addClass: (sessionId: string, className: string) => void;
  addStudent: (sessionId: string, classId: string, studentName: string, totalFee: number) => void;
  updateStudentPayment: (sessionId: string, classId: string, studentId: string, newPaidAmount: number) => void;
  setPaymentDetails: (details: PaymentDetails) => void;
}

const TuitionDataContext = createContext<TuitionDataContextType | undefined>(undefined);

export const TuitionDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sessions, setSessions] = useState<Session[]>(initialSessions);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>({
    bankName: 'Global Banking Corp',
    accountHolder: 'Jane Doe Education',
    accountNumber: '123-456-7890',
  });

  const addSession = useCallback((name: string) => {
    const newSession: Session = {
      id: `ses${Date.now()}`,
      name,
      classes: [],
    };
    setSessions(prev => [...prev, newSession]);
  }, []);

  const addClass = useCallback((sessionId: string, className: string) => {
    const newClass: Class = {
      id: `c${Date.now()}`,
      name: className,
      students: [],
    };
    setSessions(prev =>
      prev.map(s => (s.id === sessionId ? { ...s, classes: [...s.classes, newClass] } : s))
    );
  }, []);
  
  const addStudent = useCallback((sessionId: string, classId: string, studentName: string, totalFee: number) => {
      const newStudent: Student = {
          id: `s${Date.now()}`,
          name: studentName,
          parentId: `p${Date.now()}`,
          totalFee,
          paidAmount: 0,
          paymentStatus: PaymentStatus.Unpaid
      };
      setSessions(prev => prev.map(session => {
          if (session.id === sessionId) {
              return {
                  ...session,
                  classes: session.classes.map(c => {
                      if (c.id === classId) {
                          return { ...c, students: [...c.students, newStudent] };
                      }
                      return c;
                  })
              };
          }
          return session;
      }));
  }, []);

  const updateStudentPayment = useCallback((sessionId: string, classId: string, studentId: string, newPaidAmount: number) => {
    setSessions(prev => prev.map(session => {
        if(session.id !== sessionId) return session;

        return {
            ...session,
            classes: session.classes.map(c => {
                if(c.id !== classId) return c;
                return {
                    ...c,
                    students: c.students.map(student => {
                        if(student.id !== studentId) return student;

                        const paidAmount = Math.max(0, Math.min(student.totalFee, newPaidAmount));
                        let status = PaymentStatus.Unpaid;
                        if (paidAmount === student.totalFee) {
                            status = PaymentStatus.Paid;
                        } else if (paidAmount > 0) {
                            status = PaymentStatus.PartiallyPaid;
                        }
                        
                        return {...student, paidAmount: paidAmount, paymentStatus: status };
                    })
                }
            })
        }
    }));
  }, []);
  
  const value = { sessions, paymentDetails, addSession, addClass, addStudent, updateStudentPayment, setPaymentDetails };

  return (
    <TuitionDataContext.Provider value={value}>
      {children}
    </TuitionDataContext.Provider>
  );
};

export const useTuitionData = () => {
  const context = useContext(TuitionDataContext);
  if (context === undefined) {
    throw new Error('useTuitionData must be used within a TuitionDataProvider');
  }
  return context;
};
