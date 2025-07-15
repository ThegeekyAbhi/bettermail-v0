import { LoginForm } from '@/components/auth/LoginForm';
import { SparklesCore } from '@/components/magicui/sparkles';
import { AuthNavbar } from '@/components/auth/AuthNavbar';
import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useIsAuthenticated } from '@/store/authStore';

export default function LoginPage() {
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: '/app' });
    }
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) return null;

  return (
    <div className="flex rounded-4xl h-screen w-full flex-col items-center justify-center overflow-hidden rounded-md bg-black">
      <SparklesCore
        id="tsparticlesfullpage"
        background="transparent"
        minSize={0.6}
        maxSize={1.4}
        particleDensity={100}
        className="h-full w-full"
        particleColor="#FFFFFF"
      />
      <AuthNavbar />
      <div className="relative z-20 mt-16">
        <LoginForm />
      </div>
    </div>
  );
}
