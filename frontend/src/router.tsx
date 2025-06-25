// src/router.tsx
import {
    createRouter,
    Route,
    RootRoute,
} from '@tanstack/react-router';
import { Outlet } from '@tanstack/react-router';
import Home from './pages/Home';
import About from './pages/About';
import { NavbarDemo } from './components/navbar';

// Define a root route with layout
const rootRoute = new RootRoute({
    component: () => (

        <NavbarDemo >
            <Outlet />
        </NavbarDemo>
    ), // Renders navbar and children here
});

// Child routes
const homeRoute = new Route({
    getParentRoute: () => rootRoute,
    path: '/',
    component: Home,
});

const aboutRoute = new Route({
    getParentRoute: () => rootRoute,
    path: 'about',
    component: About,
});

// Build the full route tree
const routeTree = rootRoute.addChildren([homeRoute, aboutRoute]);

// Create router instance
export const router = createRouter({ routeTree });

// Optional: declare router type globally
declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}
