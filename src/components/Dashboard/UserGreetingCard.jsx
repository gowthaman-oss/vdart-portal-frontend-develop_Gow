import { useAuth } from "react-oidc-context";

function UserGreetingCard() {
    const auth = useAuth();
    // let username = auth.profile.email || "User";
    let username = "User";

    return (
        <div>
        <h1 className="text-3xl font-bold">Welcome back, {username}!</h1>
        <p className="text-gray-500 mt-1">
            Here's what's happening in your organization today.
        </p>
        </div>
    );
}

export default UserGreetingCard;