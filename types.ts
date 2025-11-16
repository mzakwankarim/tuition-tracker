
export enum PaymentStatus {
  Paid = 'Paid',
  PartiallyPaid = 'Partially Paid',
  Unpaid = 'Unpaid',
}

export interface Student {
  id: string;
  name: string;
  parentId: string;
  totalFee: number;
  paidAmount: number;
  paymentStatus: PaymentStatus;
}

export interface Class {
  id: string;
  name:string;
  students: Student[];
}

export interface Session {
  id: string;
  name: string;
  classes: Class[];
}

export interface PaymentDetails {
  bankName: string;
  accountHolder: string;
  accountNumber: string;
}
