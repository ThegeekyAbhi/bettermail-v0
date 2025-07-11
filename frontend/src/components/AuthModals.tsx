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
      <DialogContent className="  md:min-w-screen max-h-[300px] md:h-screen  flex items-center justify-center p-0 overflow-hidden bg-transparent  border-gray-800">
        <div className="flex relative  nd:max-h-full w-screen flex-col items-center justify-center overflow-hidden rounded-md  ">
          <SparklesCore
            id={`tsparticles-${type}`}
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={100}
            className="h-screen w-screen absolute opacity-50 inset-0"
            particleColor="#FFFFFF"
          />
          {/* <AuthNavbar /> */}
          <div className="relative w-full h-full opacity-100 z-[100] mt-16 flex flex-col items-center gap-6">
            {type === 'signup' ? <SignupForm /> : <LoginForm />}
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
