'use client';

import { SignupForm } from '@/components/auth/SignupForm';
import { LoginForm } from '@/components/auth/LoginForm';
import { SparklesCore } from '@/components/magicui/sparkles';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
  DialogTitle,
} from '@/components/ui/dialog';

interface AuthModalProps {
  type: 'login' | 'signup';
  trigger: React.ReactNode;
}

function AuthModal({ type, trigger }: AuthModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-none w-full md:max-h-screen shadow-nerdy p-0 m-0 border-0 backdrop:blur-sm">
        {/* Accessible DialogTitle (visually hidden) */}
        <span
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: 'hidden',
            clip: 'rect(0,0,0,0)',
            border: 0,
          }}
        >
          <DialogTitle>{type === 'signup' ? 'Sign Up' : 'Log In'}</DialogTitle>
        </span>
        {/* Add DialogClose for a working close button */}
        <div className="absolute top-4 right-4 z-20">
          <DialogClose asChild>
            <button
              aria-label="Close"
              className="rounded-full p-2 px-4 text-black dark:text-white hover:bg-gray-700 transition"
            >
              &times;
            </button>
          </DialogClose>
        </div>
        <div className="relative w-full bg-transparent flex flex-col items-center justify-center overflow-hidden">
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
          <div className="relative z-10 w-full mx-auto  flex flex-col items-center justify-center">
            {/* Form Container */}
            <div className="w-full px-4 py-8 bg-transparent rounded-2xl border shadow-2xl">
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
