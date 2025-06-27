import {
    createRouter,
    createRoute,
    createRootRoute,
    Outlet,
} from '@tanstack/react-router';
import HomePage from './pages/HomePage';
import Navbar from './components/ui/resizable-navbar-demo';
import LandingPage from './pages/LandingPage';
import { ThemeProvider } from './components/providers/theme-provider';

const rootRoute = createRootRoute({
    component: () => (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <Navbar>
                <Outlet />
            </Navbar>
        </ThemeProvider>
    ),
});

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: LandingPage });
const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: '/about', component: HomePage });

const routeTree = rootRoute.addChildren([homeRoute, aboutRoute]);

export const router = createRouter({ routeTree });
