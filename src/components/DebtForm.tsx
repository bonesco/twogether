/**
 * Debt Input Form Component
 * Allows adding and editing debt information
 */

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import type { Debt, DebtFormData, DebtFormMode } from '../types/debt';

interface DebtFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: DebtFormData) => void;
  mode: DebtFormMode;
  initialData?: Debt;
}

const DEBT_CATEGORIES = [
  'Credit Card',
  'HELOC',
  'Personal Loan',
  'Auto Loan',
  'Student Loan',
  'Mortgage',
  'Medical',
  'Other',
];

export function DebtForm({ isOpen, onClose, onSubmit, mode, initialData }: DebtFormProps) {
  const [formData, setFormData] = useState<DebtFormData>({
    name: initialData?.name || '',
    balance: initialData?.balance || 0,
    interestRate: initialData?.interestRate || 0,
    minimumPayment: initialData?.minimumPayment || 0,
    notes: initialData?.notes || '',
    category: initialData?.category || 'Other',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof DebtFormData, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof DebtFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Debt name is required';
    }

    if (formData.balance <= 0) {
      newErrors.balance = 'Balance must be greater than 0';
    }

    if (formData.interestRate < 0 || formData.interestRate > 100) {
      newErrors.interestRate = 'Interest rate must be between 0 and 100';
    }

    if (formData.minimumPayment < 0) {
      newErrors.minimumPayment = 'Minimum payment cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      balance: 0,
      interestRate: 0,
      minimumPayment: 0,
      notes: '',
      category: 'Other',
    });
    setErrors({});
    onClose();
  };

  const handleInputChange = (field: keyof DebtFormData, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-[#1a1a1a] border-[#2a2a2a] text-white">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {mode === 'add' ? 'Add New Debt' : 'Edit Debt'}
          </DialogTitle>
          <DialogDescription className="text-[#9a9a9a]">
            {mode === 'add'
              ? 'Enter the details of your debt to start tracking your payoff progress.'
              : 'Update your debt information.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            {/* Debt Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm text-white">
                Debt Name *
              </Label>
              <Input
                id="name"
                placeholder="e.g., CareCredit, USAA Card, etc."
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`bg-[#0a0a0a] border-[#2a2a2a] text-white placeholder:text-[#6a6a6a] ${
                  errors.name ? 'border-red-500' : ''
                }`}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sm text-white">
                Category
              </Label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                className="w-full h-10 px-3 rounded-md bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#6366f1] focus:border-transparent"
              >
                {DEBT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#1a1a1a]">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Balance */}
            <div className="space-y-2">
              <Label htmlFor="balance" className="text-sm text-white">
                Current Balance *
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9a9a]">$</span>
                <Input
                  id="balance"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.balance || ''}
                  onChange={(e) => handleInputChange('balance', parseFloat(e.target.value) || 0)}
                  className={`bg-[#0a0a0a] border-[#2a2a2a] text-white placeholder:text-[#6a6a6a] pl-7 ${
                    errors.balance ? 'border-red-500' : ''
                  }`}
                />
              </div>
              {errors.balance && <p className="text-xs text-red-500">{errors.balance}</p>}
            </div>

            {/* Interest Rate */}
            <div className="space-y-2">
              <Label htmlFor="interestRate" className="text-sm text-white">
                Interest Rate (APR) *
              </Label>
              <div className="relative">
                <Input
                  id="interestRate"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.interestRate || ''}
                  onChange={(e) => handleInputChange('interestRate', parseFloat(e.target.value) || 0)}
                  className={`bg-[#0a0a0a] border-[#2a2a2a] text-white placeholder:text-[#6a6a6a] pr-7 ${
                    errors.interestRate ? 'border-red-500' : ''
                  }`}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9a9a]">%</span>
              </div>
              {errors.interestRate && <p className="text-xs text-red-500">{errors.interestRate}</p>}
            </div>

            {/* Minimum Payment */}
            <div className="space-y-2">
              <Label htmlFor="minimumPayment" className="text-sm text-white">
                Minimum Monthly Payment *
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9a9a]">$</span>
                <Input
                  id="minimumPayment"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.minimumPayment || ''}
                  onChange={(e) => handleInputChange('minimumPayment', parseFloat(e.target.value) || 0)}
                  className={`bg-[#0a0a0a] border-[#2a2a2a] text-white placeholder:text-[#6a6a6a] pl-7 ${
                    errors.minimumPayment ? 'border-red-500' : ''
                  }`}
                />
              </div>
              {errors.minimumPayment && <p className="text-xs text-red-500">{errors.minimumPayment}</p>}
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-sm text-white">
                Notes (Optional)
              </Label>
              <Textarea
                id="notes"
                placeholder="e.g., 0% promo ends June 2026, promotional rate, etc."
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                className="bg-[#0a0a0a] border-[#2a2a2a] text-white placeholder:text-[#6a6a6a] min-h-[80px] resize-none"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="bg-transparent border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#6366f1] hover:bg-[#5558e3] text-white"
            >
              {mode === 'add' ? 'Add Debt' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
