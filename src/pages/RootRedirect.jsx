import { useEffect } from 'react';
import { useAuth } from 'react-oidc-context';
import { useNavigate } from 'react-router-dom';
import Home from './Home';
import Loading from '../components/Loading';

export default function RootRedirect() {
  const auth = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (auth.isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [auth.isAuthenticated, navigate]);

  if (auth.isLoading) {
    return <Loading />;
  }
  if (!auth.isAuthenticated) {
    return <Home />;
  }
  return null;
}
