import { Navigate } from '@tanstack/react-router';

const HomePage = () => {
  // Redirect to dashboard since this is the main app entry point
  return <Navigate to="/app" />;
};

export default HomePage;
