// src/components/Header.jsx
import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router-dom";
import ThemeRoller from './ThemeRoller'
import authService from '../services/authService'
import LogoWithName from "./LogoWithName";

function Header({ isLoggedIn }) {
    const auth = useAuth();
    const navigate = useNavigate();
    const handleLogin = () => {
        auth.signinRedirect();
    };

    const getInitials = (name) => {
        if (!name) return "";
        const names = name.split(" ");
        return names.map((n) => n[0]).join("").toUpperCase();
    };

    const getProfileImage = () => {
        return auth.user?.profile.picture || null;
    };

    return (
        <header className="navbar bg-base-100 border-b border-base-300">
            <div className="flex-1">
                <a 
                    className="btn btn-ghost normal-case text-xl"
                    onClick={() => navigate(isLoggedIn ? "/dashboard" : "/")}
                >
                    <LogoWithName direction="row" logoClass="h-8 w-auto" textClass="text-xl" gap="mr-2" />
                </a>

            </div>
            
            <ThemeRoller 
                themes={["light","dark","corporate","aqua","lofi","black"]} 
            />

            {isLoggedIn ? (
                <div className="flex-none gap-2">
                    <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full">
                                {getProfileImage() ? (
                                    <img src={getProfileImage()} alt="Profile" />
                                ) : (
                                    <div className="bg-neutral text-neutral-content rounded-full w-10 h-10 flex items-center justify-center">
                                        <span title={auth.user?.profile.name}>{getInitials(auth.user?.profile.name)}</span>
                                    </div>
                                )}                            
                                </div>
                        </label>
                        <ul
                            tabIndex={0}
                            className="mt-3 p-2 shadow menu menu-compact dropdown-content bg-base-100 rounded-box w-52"
                        >
                            <li>
                                <a onClick={() => navigate("/profile")}>Profile</a>
                            </li>
                            <li>
                                <a onClick={() => navigate("/settings")}>Settings</a>
                            </li>
                            <li>
                                <a onClick={authService.logout}>Logout</a>
                            </li>
                        </ul>
                    </div>
                </div>
            ) : (
                <div className="flex-none">
                    <button className="btn btn-primary" onClick={handleLogin}>
                        Login
                    </button>
                </div>
            )}
        </header>
    );
}

export default Header;