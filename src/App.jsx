// src/App.jsx
import { useAuth } from "react-oidc-context";
import {
  BrowserRouter as Router,
  useRoutes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Header from "./components/Header";
import Loading from "./components/Loading";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import routes from "./Routes";
import { useEffect } from "react";

function App() {
  const auth = useAuth();
  const location = useLocation();
  const element = useRoutes(routes);
  const currentRoute = routes.find((route) => route.path === location.pathname);
  const navigate = useNavigate();

  // Clean up URL after successful authentication
  useEffect(() => {
    if (
      auth.isAuthenticated &&
      location.search.includes("code=") &&
      location.search.includes("state=")
    ) {
      navigate(location.pathname, { replace: true });
    }
  }, [auth.isAuthenticated, location, navigate]);

  if (auth.isLoading) {
    return <Loading />;
  }

  if (auth.error) {
    return <div>Encountering error... {auth.error.message}</div>;
  }

  if (currentRoute && currentRoute.authRequired && !auth.isAuthenticated) {
    auth.signinRedirect();
    return null;
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar - Fixed on the left */}
      <div className="w-64 h-screen fixed top-0 left-0 bg-white shadow-lg">
        <Sidebar isLoggedIn={auth.isAuthenticated} />
      </div>

      {/* Main content shifted to the right */}
      <div className="ml-64 flex flex-col min-h-screen w-full">
        <Header isLoggedIn={auth.isAuthenticated} />
        <div className="flex-grow p-4 overflow-y-auto">{element}</div>
        <Footer />
      </div>
    </div>
  );
}

function RoutedApp() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default RoutedApp;