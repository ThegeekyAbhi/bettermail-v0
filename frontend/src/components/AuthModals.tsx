'use client';

import { SignupForm } from '@/components/auth/SignupForm';
import { LoginForm } from '@/components/auth/LoginForm';
import { SparklesCore } from '@/components/magicui/sparkles';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

interface AuthModalProps {
  type: 'login' | 'signup';
  trigger: React.ReactNode;
}

function AuthModal({ type, trigger }: AuthModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-none w-full md:max-h-screen shadow-nerdy p-0 m-0 border-0   backdrop:blur-sm">
        <div className="relative w-full bg- bg-transparent flex flex-col items-center justify-center overflow-hidden">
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
          <div className="relative z-10 w-full mx-auto px-4 py-8 flex flex-col items-center justify-center">
            {/* Form Container */}
            <div className="w-full bg-transparent rounded-2xl border shadow-2xl">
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
