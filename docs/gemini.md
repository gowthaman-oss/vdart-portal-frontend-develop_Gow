Got it! Let's incorporate routing, authentication, and the necessary pages for your intranet portal. We'll use `react-router-dom` for routing and `amazon-cognito-identity-js` for AWS Cognito OAuth OIDC integration.

**1. Install Dependencies:**

```bash
npm install react-router-dom amazon-cognito-identity-js
```

**2. Configure AWS Cognito:**

You'll need to set up an AWS Cognito User Pool and an App Client. Obtain the following details:

* `UserPoolId`
* `ClientId`
* `RedirectUri` (e.g., `http://localhost:3000/dashboard`)
* `LogoutUri` (e.g., `http://localhost:3000/`)
* `Authority` (e.g., `https://cognito-idp.us-east-1.amazonaws.com/your-user-pool-id`)

**3. Cognito Service (cognito.js):**

Create a `cognito.js` file to handle Cognito interactions:

```javascript
// src/services/cognito.js
import {
  CognitoUserPool,
  CognitoUser,
  AuthenticationDetails,
} from "amazon-cognito-identity-js";

const poolData = {
  UserPoolId: "YOUR_USER_POOL_ID",
  ClientId: "YOUR_CLIENT_ID",
};

const userPool = new CognitoUserPool(poolData);

export const getCognitoUser = (username) => {
  return new CognitoUser({
    Username: username,
    Pool: userPool,
  });
};

export const authenticateUser = (username, password) => {
  return new Promise((resolve, reject) => {
    const authenticationData = {
      Username: username,
      Password: password,
    };
    const authenticationDetails = new AuthenticationDetails(authenticationData);

    const cognitoUser = getCognitoUser(username);

    cognitoUser.authenticateUser(authenticationDetails, {
      onSuccess: (result) => {
        resolve(result);
      },
      onFailure: (err) => {
        reject(err);
      },
    });
  });
};

export const logoutUser = () => {
    const cognitoUser = userPool.getCurrentUser();
    if(cognitoUser){
        cognitoUser.signOut();
    }
};

export const getCurrentUser = () => {
  return userPool.getCurrentUser();
};
```

**4. Pages:**

**Home.jsx (Logged Out):**

```jsx
// src/pages/Home.jsx
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">Welcome to the Intranet</h1>
          <p className="py-6">
            Access your tools and resources here. Please log in to continue.
          </p>
          <button className="btn btn-primary" onClick={() => navigate("/login")}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
```

**Dashboard.jsx (Logged In):**

```jsx
// src/pages/Dashboard.jsx
function Dashboard() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p>Welcome to your dashboard!</p>
    </div>
  );
}

export default Dashboard;
```

**Login.jsx:**

```jsx
// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authenticateUser } from "../services/cognito";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await authenticateUser(username, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
          <form className="card-body" onSubmit={handleSubmit}>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Username</span>
              </label>
              <input
                type="text"
                placeholder="username"
                className="input input-bordered"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                placeholder="password"
                className="input input-bordered"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-primary">Login</button>
            </div>
            {error && <p className="text-red-500">{error}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
```

**5. Header.jsx (Logged In):**

```jsx
// src/components/Header.jsx
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/cognito";

function Header({ isLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <header className="navbar bg-base-100">
      <div className="flex-1">
        <a className="btn btn-ghost normal-case text-xl">Intranet Portal</a>
      </div>
      {isLoggedIn && (
        <div className="flex-none gap-2">
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img src="/images/stock/photo-1534528741702-a1c30e4c24df.jpg" />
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
                <a onClick={handleLogout}>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
```

**6. App.jsx (Routing):**

```jsx
// src/App.jsx
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getCurrentUser } from "./services/cognito";
import Header from "./components/Header";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = getCurrentUser();
    setIsLoggedIn(!!user);
    if(user && window.location.pathname === '/'){
        navigate('/dashboard')
    }
  }, [navigate]);

  return (
    <div>
      <Header isLoggedIn={isLoggedIn} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

function RoutedApp(){
    return(
        <Router>
            <App/>
        </Router>
    )
}

export default RoutedApp;
```

**Important Notes:**

* **AWS Cognito Configuration:** Replace the placeholder values for `UserPoolId`, `ClientId`, `RedirectUri`, `LogoutUri`, and `Authority` with your actual AWS Cognito settings.
* **Error Handling:** The provided code includes basic error handling for login. You'll likely want to enhance this with more robust error handling and user feedback.
* **Security:** Ensure that you follow security best practices when handling user credentials and authentication. Never expose sensitive information in your client-side code.
* **User Profile and Settings:** The `Profile` and `Settings` pages are placeholders. You'll need to implement the actual functionality for these pages based on your requirements.
* **Logout:** The logout function in `Header.jsx` calls the logout function from `cognito.js`.
* **Authorization:** The provided code only handles authentication. For authorization (controlling access to specific resources), you'll need to implement additional logic based on user roles or groups.
* **Image:** I added a placeholder image for the user profile. This should be replaced with actual user images.
* **State management:** For larger applications, consider using a state management library like Redux or Context API.
* **Environment Variables:** It is best practice to store sensitive information such as UserPoolId and ClientId in environment variables.
* **Async/Await:** The login function uses async/await to handle the asynchronous nature of the Cognito authentication process.
* **Redirects:** The app.jsx file includes a useEffect hook that redirects logged in users away from the home page.
* **Typescript:** For production applications, consider using typescript for type checking.

Let me know if you have any more questions or need further assistance!
