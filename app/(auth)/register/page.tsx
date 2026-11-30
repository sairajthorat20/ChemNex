import React from 'react';
import RegisterForm from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="bg-surface-container-low min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6">
      <RegisterForm />
    </div>
  );
}
