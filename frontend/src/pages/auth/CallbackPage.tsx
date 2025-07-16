import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';

import { useAuthStore } from '@/store/authStore';
import { getUserProfile } from '@/services/apiClient';

const CallbackPage = () => {
  const navigate = useNavigate();
  const setToken = useAuthStore((s) => s.setToken);
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    if (token) {
      localStorage.setItem('token', token);
      setToken(token);
      // Fetch full user profile from backend using apiClient
      getUserProfile()
        .then((data) => {
          console.log('Got data as : ', data);

          if (data && data.user) {
            localStorage.setItem('user', data.user);
            setUser(data.user);
          }
          navigate({ to: '/app' });
        })
        .catch((err: unknown) => {
          console.error('Failed to fetch user profile', err);
          navigate({
            to: '/login',
            search: { error: 'failed to get your profile' },
          });
        });
    } else {
      navigate({ to: '/login', search: { error: 'Google OAuth failed' } });
    }
  }, []);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-lg font-semibold text-neutral-700 dark:text-neutral-200">
        Authenticating with Google...
      </div>
    </div>
  );
};

export default CallbackPage;
