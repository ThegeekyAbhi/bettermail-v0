import {
    createRouter,
    createRoute,
    createRootRoute,
    Outlet,
} from '@tanstack/react-router';

import { ThemeProvider } from './components/providers/theme-provider';
import Navbar from './components/ui/resizable-navbar-demo';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';

// Root layout wrapper
const Root = createRootRoute({
    component: () => (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <Outlet />
        </ThemeProvider>
    ),
});

// Public routes
const landingRoute = createRoute({
    getParentRoute: () => Root,
    path: '/',
    component: LandingPage,
});
const loginRoute = createRoute({
    getParentRoute: () => Root,
    path: '/login',
    component: LoginPage,
});
const signupRoute = createRoute({
    getParentRoute: () => Root,
    path: '/signup',
    component: SignupPage,
});

// App (protected) layout route
const appLayoutRoute = createRoute({
    getParentRoute: () => Root,
    path: 'app',
    component: () => (
        <Navbar>
            <div className="mt-20">
                <Outlet />
            </div>
        </Navbar>
    ),
});

// Protected routes
const homeRoute = createRoute({
    getParentRoute: () => appLayoutRoute,
    path: '/',
    component: DashboardPage,
});

// Build route tree
Root.addChildren([landingRoute, loginRoute, signupRoute, appLayoutRoute]);
appLayoutRoute.addChildren([homeRoute]);

// Custom NotFound component
function NotFoundComponent() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center">
            <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
            <p className="text-lg mb-8">Sorry, the page you are looking for does not exist.</p>
            <a href="/" className="text-blue-500 underline">Go to Home</a>
        </div>
    );
}

export const router = createRouter({
    routeTree: Root,
    defaultNotFoundComponent: NotFoundComponent,
});