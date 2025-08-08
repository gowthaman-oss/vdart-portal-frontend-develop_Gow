// LogoutCallback.jsx or a similar file

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // or your routing library
import Loading from '../components/Loading';
import { useAuth } from "react-oidc-context";


const Logout = () => {
    const navigate = useNavigate();
    const auth = useAuth();

    useEffect(() => {
        // Clear local and session storage
        auth.removeUser();
        localStorage.clear();
        sessionStorage.clear(); 

        //Redirect to your desired post-logout page (e.g., login page)
        setTimeout(() => {
            navigate('/'); // Or navigate('/login');
        }, 3000);        
    }, [navigate]);

    // You can also display a simple "Logging out..." message here while the effect runs.
    return <Loading purpose='Logging out...' />;
    
};

export default Logout;
