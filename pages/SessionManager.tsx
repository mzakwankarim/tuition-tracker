
import React, { useState } from 'react';
import { useTuitionData } from '../context/TuitionDataContext';
import { Session, Class, Student, PaymentStatus } from '../types';
import { PlusIcon, PencilIcon, ChevronDownIcon, ChevronRightIcon } from '../components/Icons';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';

const SessionManager: React.FC = () => {
    const { sessions, addSession, addClass, addStudent, updateStudentPayment } = useTuitionData();
    const [expandedSessions, setExpandedSessions] = useState<Set<string>>(new Set([sessions.length > 0 ? sessions[0].id : '']));
    const [expandedClasses, setExpandedClasses] = useState<Set<string>>(new Set());
    
    const [isSessionModalOpen, setSessionModalOpen] = useState(false);
    const [isClassModalOpen, setClassModalOpen] = useState(false);
    const [isStudentModalOpen, setStudentModalOpen] = useState(false);
    const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
    
    const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
    const [activeClassId, setActiveClassId] = useState<string | null>(null);
    const [activeStudent, setActiveStudent] = useState<Student | null>(null);

    const [newSessionName, setNewSessionName] = useState('');
    const [newClassName, setNewClassName] = useState('');
    const [newStudentName, setNewStudentName] = useState('');
    const [newStudentFee, setNewStudentFee] = useState('');
    const [newPaymentAmount, setNewPaymentAmount] = useState('');


    const handleToggleSession = (sessionId: string) => {
        setExpandedSessions(prev => {
            const newSet = new Set(prev);
            if (newSet.has(sessionId)) newSet.delete(sessionId);
            else newSet.add(sessionId);
            return newSet;
        });
    };

    const handleToggleClass = (classId: string) => {
        setExpandedClasses(prev => {
            const newSet = new Set(prev);
            if (newSet.has(classId)) newSet.delete(classId);
            else newSet.add(classId);
            return newSet;
        });
    };

    const handleAddSession = () => {
        if (newSessionName.trim()) {
            addSession(newSessionName);
            setNewSessionName('');
            setSessionModalOpen(false);
        }
    };
    
    const handleAddClass = () => {
        if (newClassName.trim() && activeSessionId) {
            addClass(activeSessionId, newClassName);
            setNewClassName('');
            setClassModalOpen(false);
        }
    };
    
    const handleAddStudent = () => {
        if (newStudentName.trim() && newStudentFee && activeSessionId && activeClassId) {
            addStudent(activeSessionId, activeClassId, newStudentName, parseFloat(newStudentFee));
            setNewStudentName('');
            setNewStudentFee('');
            setStudentModalOpen(false);
        }
    };
    
    const handleUpdatePayment = () => {
        if (newPaymentAmount && activeSessionId && activeClassId && activeStudent) {
            updateStudentPayment(activeSessionId, activeClassId, activeStudent.id, parseFloat(newPaymentAmount));
            setNewPaymentAmount('');
            setPaymentModalOpen(false);
        }
    };
    
    const openPaymentModal = (session: Session, cls: Class, student: Student) => {
        setActiveSessionId(session.id);
        setActiveClassId(cls.id);
        setActiveStudent(student);
        setNewPaymentAmount(student.paidAmount.toString());
        setPaymentModalOpen(true);
    };

    const statusBadge = (status: PaymentStatus) => {
        const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
        switch (status) {
            case PaymentStatus.Paid: return `${baseClasses} bg-emerald-100 text-emerald-800`;
            case PaymentStatus.PartiallyPaid: return `${baseClasses} bg-amber-100 text-amber-800`;
            case PaymentStatus.Unpaid: return `${baseClasses} bg-red-100 text-red-800`;
        }
    };
    
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Manage Sessions</h1>
                <Button onClick={() => setSessionModalOpen(true)}><PlusIcon className="h-5 w-5 mr-2"/>Add Session</Button>
            </div>

            <div className="bg-white rounded-lg shadow-md border border-slate-200">
                {sessions.map(session => (
                    <div key={session.id} className="border-b last:border-b-0 border-slate-200">
                        <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50" onClick={() => handleToggleSession(session.id)}>
                            <div className="flex items-center">
                                {expandedSessions.has(session.id) ? <ChevronDownIcon className="h-5 w-5 mr-2"/> : <ChevronRightIcon className="h-5 w-5 mr-2"/>}
                                <h2 className="text-xl font-semibold text-slate-700">{session.name}</h2>
                            </div>
                            <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setActiveSessionId(session.id); setClassModalOpen(true); }}><PlusIcon className="h-4 w-4 mr-1"/>Add Class</Button>
                        </div>
                        {expandedSessions.has(session.id) && (
                            <div className="pl-6 pr-4 pb-4">
                                {session.classes.length > 0 ? session.classes.map(cls => (
                                    <div key={cls.id} className="mt-2 bg-slate-50 rounded-lg p-3">
                                        <div className="flex items-center justify-between cursor-pointer" onClick={() => handleToggleClass(cls.id)}>
                                            <div className="flex items-center">
                                                {expandedClasses.has(cls.id) ? <ChevronDownIcon className="h-5 w-5 mr-2 text-slate-500"/> : <ChevronRightIcon className="h-5 w-5 mr-2 text-slate-500"/>}
                                                <h3 className="font-semibold text-slate-600">{cls.name}</h3>
                                            </div>
                                            <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setActiveSessionId(session.id); setActiveClassId(cls.id); setStudentModalOpen(true); }}><PlusIcon className="h-4 w-4 mr-1"/>Add Student</Button>
                                        </div>
                                        {expandedClasses.has(cls.id) && (
                                            <div className="mt-2 pl-4">
                                                <table className="min-w-full divide-y divide-slate-200">
                                                    <thead className="bg-slate-100">
                                                        <tr>
                                                            <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                                                            <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Total Fee</th>
                                                            <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Paid</th>
                                                            <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                                            <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="bg-white divide-y divide-slate-200">
                                                        {cls.students.map(student => (
                                                            <tr key={student.id}>
                                                                <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-slate-900">{student.name}</td>
                                                                <td className="px-4 py-2 whitespace-nowrap text-sm text-slate-500">${student.totalFee.toLocaleString()}</td>
                                                                <td className="px-4 py-2 whitespace-nowrap text-sm text-slate-500">${student.paidAmount.toLocaleString()}</td>
                                                                <td className="px-4 py-2 whitespace-nowrap text-sm"><span className={statusBadge(student.paymentStatus)}>{student.paymentStatus}</span></td>
                                                                <td className="px-4 py-2 whitespace-nowrap text-sm">
                                                                    <Button variant="outline" size="sm" onClick={() => openPaymentModal(session, cls, student)}>
                                                                        <PencilIcon className="h-4 w-4 mr-1"/> Update
                                                                    </Button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>
                                )) : <p className="text-slate-500 pl-4 py-2">No classes in this session yet.</p>}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Modals */}
            <Modal isOpen={isSessionModalOpen} onClose={() => setSessionModalOpen(false)} title="Add New Session">
                <Input label="Session Name" value={newSessionName} onChange={e => setNewSessionName(e.target.value)} placeholder="e.g., Year 2025" />
                <div className="mt-4 flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setSessionModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAddSession}>Create</Button>
                </div>
            </Modal>
            
            <Modal isOpen={isClassModalOpen} onClose={() => setClassModalOpen(false)} title="Add New Class">
                <Input label="Class Name" value={newClassName} onChange={e => setNewClassName(e.target.value)} placeholder="e.g., Advanced Mathematics" />
                <div className="mt-4 flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setClassModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAddClass}>Create</Button>
                </div>
            </Modal>
            
            <Modal isOpen={isStudentModalOpen} onClose={() => setStudentModalOpen(false)} title="Add New Student">
                <Input label="Student Name" value={newStudentName} onChange={e => setNewStudentName(e.target.value)} placeholder="e.g., John Doe" />
                <Input label="Total Fee ($)" type="number" value={newStudentFee} onChange={e => setNewStudentFee(e.target.value)} placeholder="e.g., 1200" />
                <div className="mt-4 flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setStudentModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAddStudent}>Add Student</Button>
                </div>
            </Modal>

            <Modal isOpen={isPaymentModalOpen} onClose={() => setPaymentModalOpen(false)} title={`Update Payment for ${activeStudent?.name}`}>
                <p>Total Fee: <strong>${activeStudent?.totalFee.toLocaleString()}</strong></p>
                <Input label="New Paid Amount ($)" type="number" value={newPaymentAmount} onChange={e => setNewPaymentAmount(e.target.value)} placeholder="Enter total amount paid so far" />
                <div className="mt-4 flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setPaymentModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleUpdatePayment}>Update</Button>
                </div>
            </Modal>
        </div>
    );
};

export default SessionManager;
