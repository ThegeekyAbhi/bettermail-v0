import { SignupForm } from '@/components/auth/SignupForm';
import { SparklesCore } from '@/components/magicui/sparkles';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useIsAuthenticated, useAuthHydrated } from '@/store/authStore';

export default function SignupModal() {
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();
  const hydrated = useAuthHydrated();

  useEffect(() => {
    console.log('Hey user is ', isAuthenticated, ' and hydrated is ', hydrated);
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
      <DialogTrigger asChild>
        <Button variant="outline">Sign Up</Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl relative max-h-[80vh] p-0 overflow-hidden bg-black border-gray-800">
        <div className="flex h-[80vh] min-w-full flex-col items-center justify-center overflow-hidden rounded-md bg-black relative">
          <SparklesCore
            id="tsparticlesfullpage"
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={100}
            className="h-full w-full absolute inset-0"
            particleColor="#FFFFFF"
          />
          <div className="relative z-20 mt-16">
            <SignupForm />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
