// src/components/ui/Toast.tsx
import * as React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

export type ToastVariant = 'default' | 'success' | 'warning' | 'error';

export interface ToastProps {
  id: string;
  title?: string;
  description: string;
  variant?: ToastVariant;
  duration?: number; // in milliseconds
  onOpenChange?: (open: boolean) => void;
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (
    { 
      id,
      title,
      description,
      variant = 'default',
      onOpenChange,
      ...props 
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(true);

    const handleClose = () => {
      setOpen(false);
      onOpenChange?.(false);
    };

    const variantClasses = {
      default: 'bg-white border border-gray-200 text-gray-900',
      success: 'bg-green-50 border border-green-200 text-green-800',
      warning: 'bg-yellow-50 border border-yellow-200 text-yellow-800',
      error: 'bg-red-50 border border-red-200 text-red-800',
    };

    const iconColor = {
      default: 'text-gray-400',
      success: 'text-green-500',
      warning: 'text-yellow-500',
      error: 'text-red-500',
    };

    if (!open) return null;

    return (
      <div
        ref={ref}
        className={`max-w-md w-full rounded-lg shadow-lg pointer-events-auto ${variantClasses[variant]}`}
        {...props}
      >
        <div className="flex p-4">
          <div className="flex-shrink-0">
            {variant === 'success' && (
              <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {variant === 'warning' && (
              <svg className="h-5 w-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            )}
            {variant === 'error' && (
              <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
            {variant === 'default' && (
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M