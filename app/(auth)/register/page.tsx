import React, { Suspense } from 'react';
import RegisterForm from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="bg-surface-container-low min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6">
      <Suspense fallback={
        <div className="w-full max-w-xl bg-surface border border-outline rounded-2xl p-8 text-center text-secondary text-xs">
          Loading registration form...
        </div>
      }>
        <RegisterForm />
      </Suspense>
    </div>
  );
}
