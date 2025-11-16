
import React, { useState } from 'react';
import { useTuitionData } from '../context/TuitionDataContext';
import { PaymentDetails } from '../types';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { CheckCircleIcon } from '../components/Icons';

const Settings: React.FC = () => {
  const { paymentDetails, setPaymentDetails } = useTuitionData();
  const [details, setDetails] = useState<PaymentDetails>(paymentDetails);
  const [isSaved, setIsSaved] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentDetails(details);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000); // Hide message after 3 seconds
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Payment Settings</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-700">Bank Account Details</h2>
            <p className="text-sm text-slate-500 mt-1">
              This information will be displayed to parents for making tuition payments.
            </p>
          </div>
          
          <Input
            label="Bank Name"
            id="bankName"
            name="bankName"
            value={details.bankName}
            onChange={handleInputChange}
            placeholder="e.g., Global Banking Corp"
          />

          <Input
            label="Account Holder Name"
            id="accountHolder"
            name="accountHolder"
            value={details.accountHolder}
            onChange={handleInputChange}
            placeholder="e.g., John Doe's Tutoring"
          />

          <Input
            label="Account Number"
            id="accountNumber"
            name="accountNumber"
            value={details.accountNumber}
            onChange={handleInputChange}
            placeholder="e.g., 123-456-7890"
          />

          <div className="flex items-center justify-end pt-2">
            {isSaved && (
              <div className="flex items-center text-emerald-600 mr-4 transition-opacity duration-300">
                <CheckCircleIcon className="h-5 w-5 mr-1" />
                <span className="text-sm font-medium">Saved successfully!</span>
              </div>
            )}
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </Card>
      
       <div className="mt-8">
            <h3 className="text-lg font-semibold text-slate-700">Parent Preview</h3>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              This is how the payment information will appear to parents.
            </p>
            <div className="bg-slate-100 border border-slate-200 rounded-lg p-6">
                <h4 className="font-bold text-slate-800">Payment Instructions</h4>
                <p className="text-sm text-slate-600 mt-2">Please transfer the tuition fee to the following bank account:</p>
                <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex justify-between"><span className="text-slate-500">Bank:</span> <span className="font-mono text-slate-700">{details.bankName || "Not set"}</span></li>
                    <li className="flex justify-between"><span className="text-slate-500">Account Name:</span> <span className="font-mono text-slate-700">{details.accountHolder || "Not set"}</span></li>
                    <li className="flex justify-between"><span className="text-slate-500">Account Number:</span> <span className="font-mono text-slate-700">{details.accountNumber || "Not set"}</span></li>
                </ul>
            </div>
        </div>
    </div>
  );
};

export default Settings;
