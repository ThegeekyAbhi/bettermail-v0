'use client';

import { SignupForm } from '@/components/auth/SignupForm';
import { LoginForm } from '@/components/auth/LoginForm';
import { SparklesCore } from '@/components/magicui/sparkles';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from '@/components/ui/dialog';

interface AuthModalProps {
  type: 'login' | 'signup';
  trigger: React.ReactNode;
}

import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useIsAuthenticated, useAuthHydrated } from '@/store/authStore';

function AuthModal({ type, trigger }: AuthModalProps) {
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();
  const hydrated = useAuthHydrated();

  useEffect(() => {
    if (hydrated && isAuthenticated) {
      navigate({ to: '/app' });
    }
  }, [hydrated, isAuthenticated, navigate]);

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg font-semibold text-neutral-700 dark:text-neutral-200">
          Loading...
        </div>
      </div>
    );
  }

  if (isAuthenticated) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-none w-full md:max-h-screen shadow-nerdy p-0 m-0 border-0 bg-transparent backdrop-blur-sm rounded-4xl">
        {/* Accessible DialogTitle (visually hidden) */}
        <DialogTitle className="sr-only">
          {type === 'signup' ? 'Sign Up' : 'Log In'}
        </DialogTitle>

        <div className="relative w-full bg-transparent flex flex-col items-center justify-center overflow-hidden min-h-[80vh]">
          {/* Background Sparkles */}
          <SparklesCore
            id={`tsparticles-${type}`}
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={100}
            className="absolute inset-0 w-full h-full opacity-30"
            particleColor="#FFFFFF"
          />

          {/* Content Container */}
          <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center justify-center">
            {/* Form Container */}
            <div className="w-full px-6 py-8 bg-black/5 backdrop-blur-sm rounded-4xl shadow-2xl">
              {type === 'signup' ? <SignupForm /> : <LoginForm />}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function SignupModal({ trigger }: { trigger: React.ReactNode }) {
  return <AuthModal type="signup" trigger={trigger} />;
}

export function LoginModal({ trigger }: { trigger: React.ReactNode }) {
  return <AuthModal type="login" trigger={trigger} />;
}
