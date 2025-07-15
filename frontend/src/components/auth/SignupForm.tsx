'use client';
import React, { useState } from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { cn } from '@/lib/utils';
import { useNavigate } from '@tanstack/react-router';
import { signupUser } from '@/services/api.service'; // You must create this

export function SignupForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, password } = formData;

    if (!name || !email || !password) {
      setError('All fields are required.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    try {
      setLoading(true);
      const res = await signupUser(name, email, password);

      if (!res || !(res.token || res.accessToken)) {
        throw new Error(res.error || 'Signup failed');
      }

      const token = res.token || res.accessToken;
      localStorage.setItem('token', token);
      navigate({ to: '/app' });
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shadow-input rounded-4xl mx-auto w-full   bg-white p-4 md:p-8 dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
        Welcome to BetterMail
      </h2>
      <p className="mt-2 md:hidden md:text-md text-xs  text-neutral-500 dark:text-neutral-300">
        Create your account to get started with AI-powered email management.
      </p>
      <p className="mt-2 hidden md:block max-w-sm text-xs text-neutral-600 dark:text-neutral-300">
        Join thousands of professionals who trust BetterMail for smarter email
        management with AI-powered features.
      </p>

      <form className="my-8 " onSubmit={handleSubmit}>
        <LabelInputContainer className="mb-4 md:text-md md:text-md text-xs">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </LabelInputContainer>

        <LabelInputContainer className="mb-4 md:text-md text-xs">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </LabelInputContainer>

        <LabelInputContainer className="mb-8 md:text-md text-xs">
          <Label className="" htmlFor="password">
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </LabelInputContainer>

        {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="group/btn cursor-pointer text-sm relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
        >
          {loading ? 'Creating Account...' : 'Create Account →'}
          <BottomGradient />
        </button>

        <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
        <div className="flex flex-row gap-3">
          <button
            type="button"
            className="w-1/2 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-gray-300 bg-white py-2 text-black dark:bg-zinc-900 dark:text-white"
            onClick={() =>
              (window.location.href = `${
                import.meta.env.VITE_API_URL || 'http://localhost:3000'
              }/auth/google/signup`)
            }
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="h-5 w-5"
            />
            Google
          </button>
          <button
            type="button"
            className="w-1/2 cursor-pointer flex items-center justify-center gap-2 rounded-md border border-blue-400 bg-white py-2 text-blue-700 dark:bg-zinc-900 dark:text-blue-300"
            onClick={() =>
              (window.location.href = `${
                import.meta.env.VITE_API_URL || 'http://localhost:3000'
              }/auth/outlook`)
            }
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg"
              alt="Outlook"
              className="h-5 w-5"
            />
            Outlook
          </button>
        </div>
      </form>
    </div>
  );
}

const BottomGradient = () => (
  <>
    <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
    <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
  </>
);

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn('flex w-full flex-col space-y-2', className)}>
    {children}
  </div>
);
