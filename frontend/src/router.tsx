import {
    createRouter,
    createRoute,
    createRootRoute,
    Outlet,
} from '@tanstack/react-router';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ResizableNavbarDemo from './components/ui/resizable-navbar-demo';

const rootRoute = createRootRoute({
    component: () => (
        <>
            <ResizableNavbarDemo >
                <Outlet />
            </ResizableNavbarDemo>
        </>
    ),
});

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: HomePage });
const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: '/about', component: AboutPage });

const routeTree = rootRoute.addChildren([homeRoute, aboutRoute]);

export const router = createRouter({ routeTree });
