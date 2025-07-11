'use client';

import { ThemeToggle } from '@/components/ui/theme-toggle';
import {
  Navbar,
  NavBody,
  // NavItems,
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
  // const navItems = [];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [githubStars, setGithubStars] = useState<number | null>(null);

  // Fetch GitHub stars (replace with your actual repo)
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
        setGithubStars(120000); // Fallback number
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
      <span> GitHub</span>
      {githubStars && (
        <div className="flex items-center gap-1 bg-white dark:bg-gray-900 px-2 py-1 rounded-md border border-gray-200 dark:border-gray-700">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-semibold">
            {formatStarCount(githubStars)}
          </span>
        </div>
      )}
      {/* <ExternalLink className="w-3 h-3 opacity-50" /> */}
    </a>
  );

  return (
    <div className="relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          {/* <NavItems items={navItems} /> */}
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
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 hover:scale-105 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-gray-700 dark:text-gray-300 transform rotate-0 transition-transform duration-200" />
                ) : (
                  <div className="w-5 h-5 flex flex-col justify-center space-y-1">
                    <div className="w-full h-0.5 bg-gray-700 dark:bg-gray-300 rounded transition-all duration-200 transform origin-center"></div>
                    <div className="w-full h-0.5 bg-gray-700 dark:bg-gray-300 rounded transition-all duration-200"></div>
                    <div className="w-full h-0.5 bg-gray-700 dark:bg-gray-300 rounded transition-all duration-200 transform origin-center"></div>
                  </div>
                )}
              </button>
            </div>
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {/* Close button for mobile menu */}
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-105 border border-gray-200 dark:border-gray-700"
                aria-label="Close menu"
              ></button>
            </div>
            {/* Navigation Links */}
            {/* <div className="flex flex-col gap-2 mb-6">
              {navItems?.map((item, idx) => (
                <a
                  key={`mobile-link-${idx}`}
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="relative text-gray-700 dark:text-gray-300 py-3 px-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200 hover:translate-x-1 border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
                >
                  <span className="block font-medium">{item.name}</span>
                </a>
              ))}
            </div> */}

            {/* GitHub Button */}
            <div className="mb-6">
              <div className="transform hover:scale-[1.02] transition-transform duration-200">
                <GitHubButton isMobile />
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent mb-6" />

            {/* Auth Buttons */}
            <div className="flex flex-col gap-3">
              <div className="transform hover:scale-[1.02] transition-transform duration-200">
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
              </div>
              <div className="transform hover:scale-[1.02] transition-transform duration-200">
                <SignupModal
                  trigger={
                    <NavbarButton
                      variant="primary"
                      className="w-full py-3 text-center hover:shadow-lg transition-all duration-200"
                    >
                      Get Started Free
                    </NavbarButton>
                  }
                />
              </div>
            </div>

            {/* Footer info in mobile menu */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                Join thousands of users transforming their workflow
              </p>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
      {children}
    </div>
  );
}
