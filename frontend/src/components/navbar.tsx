'use client';

import { ThemeToggle } from '@/components/ui/theme-toggle';
import {
  Navbar,
  NavBody,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavMenu,
} from '@/components/ui/resizable-navbar';
import { useState, useEffect } from 'react';
import { SignupModal, LoginModal } from './AuthModals';
import { Github, Star, X, Zap } from 'lucide-react';

type NavbarDemoProps = {
  children?: React.ReactNode;
};

export function NavbarDemo({ children }: NavbarDemoProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [githubStars, setGithubStars] = useState<number | null>(null);

  // Fetch GitHub stars
  useEffect(() => {
    const fetchGithubStars = async () => {
      try {
        const response = await fetch(
          'https://api.github.com/repos/nerdyabhi/uber'
        );
        const data = await response.json();
        setGithubStars(data.stargazers_count);
      } catch (error) {
        console.error('Failed to fetch GitHub stars:', error);
        setGithubStars(5); // Fallback number
      }
    };

    fetchGithubStars();
  }, []);

  const formatStarCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  const GitHubButton = ({ isMobile = false }: { isMobile?: boolean }) => (
    <a
      href="https://github.com/nerdyabhi/uber"
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center gap-2 px-3 py-2 rounded-lg
        bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/50 dark:hover:bg-gray-700/50
        text-gray-700 dark:text-gray-300 text-sm font-medium
        transition-colors duration-200 border border-gray-200 dark:border-gray-700
        ${isMobile ? 'w-full justify-center' : ''}
      `}
    >
      <Github className="w-4 h-4" />
      <span>GitHub</span>
      {githubStars && (
        <div className="flex items-center gap-1 bg-white dark:bg-gray-900 px-2 py-1 rounded-md border border-gray-200 dark:border-gray-700">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-semibold">
            {formatStarCount(githubStars)}
          </span>
        </div>
      )}
    </a>
  );

  const AnimatedMenuIcon = ({ isOpen }: { isOpen: boolean }) => (
    <div className="w-6 h-6 flex flex-col justify-center items-center relative">
      <div
        className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 transform ${
          isOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
        }`}
      />
      <div
        className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
          isOpen ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 transform ${
          isOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1.5'
        }`}
      />
    </div>
  );

  return (
    <div className="relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <LoginModal
              trigger={
                <NavbarButton
                  variant="secondary"
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                >
                  Login
                </NavbarButton>
              }
            />
            <SignupModal
              trigger={
                <NavbarButton
                  variant="primary"
                  className="hover:scale-105 transition-transform duration-200"
                >
                  Get Started
                  <Zap className="w-5 inline ml-2 h-5 text-yellow-500" />
                </NavbarButton>
              }
            />
            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />
            <GitHubButton />
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                <AnimatedMenuIcon isOpen={isMobileMenuOpen} />
              </button>
            </div>
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {/* Enhanced Mobile Menu Content */}
            <div className="flex flex-col h-full">
              {/* Header with close button */}
              <div className="flex justify-end mb-6">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 border border-gray-200 dark:border-gray-700"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* GitHub Button */}
              <div className="mb-6">
                <GitHubButton isMobile />
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent mb-6" />

              {/* Auth Buttons */}
              <div className="flex flex-col gap-3 mb-8">
                <LoginModal
                  trigger={
                    <NavbarButton
                      variant="secondary"
                      className="w-full py-3 text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200 border border-gray-200 dark:border-gray-700"
                    >
                      Login
                    </NavbarButton>
                  }
                />
                <SignupModal
                  trigger={
                    <NavbarButton
                      variant="primary"
                      className="w-full py-3 text-center hover:shadow-lg transition-all duration-200"
                    >
                      Get Started Free
                      <Zap className="w-4 h-4 inline ml-2 text-yellow-500" />
                    </NavbarButton>
                  }
                />
              </div>

              {/* Footer info */}
              <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                  Join thousands of users transforming their workflow
                </p>
              </div>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
      {children}
    </div>
  );
}
