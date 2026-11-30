import React from 'react';
import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="bg-surface-container-low min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6">
      <LoginForm />
    </div>
  );
}
