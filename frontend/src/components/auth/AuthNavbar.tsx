import { Link } from '@tanstack/react-router';
import { NavbarLogo, NavbarButton } from '@/components/ui/resizable-navbar';
import { ThemeToggle } from '@/components/ui/theme-toggle';

export function AuthNavbar() {
    return (
        <div className="fixed top-0 left-0 right-0 p-4 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <NavbarLogo />

                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <div className="hidden sm:flex items-center gap-3">
                        <NavbarButton as={Link} href="/login" variant="secondary">
                            Login
                        </NavbarButton>
                        <NavbarButton as={Link} href="/signup" variant="primary">
                            Sign Up
                        </NavbarButton>
                    </div>
                </div>
            </div>
        </div>
    );
}
