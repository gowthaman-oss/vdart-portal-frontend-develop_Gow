Yes, let's update the code to use `react-oidc-context` and `oidc-client-ts` for a more robust and compliant OIDC integration with AWS Cognito. This approach simplifies the authentication flow and provides a cleaner way to manage user sessions.

**1. Install Dependencies:**

You've already provided the command, but just to reiterate:

```bash
npm install oidc-client-ts react-oidc-context --save
```

**2. Configure `react-oidc-context` (index.js):**

Update your `index.js` file to wrap your `App` component with the `AuthProvider` and configure it with your Cognito settings.

```javascript
// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "react-oidc-context";

const cognitoAuthConfig = {
  authority: "https://cognito-idp.YOUR_AWS_REGION.amazonaws.com/YOUR_USER_POOL_ID",
  client_id: "YOUR_CLIENT_ID",
  redirect_uri: "http://localhost:5173/dashboard",
  response_type: "code",
  scope: "openid profile email", // Adjust scopes as needed
  post_logout_redirect_uri: "http://localhost:5173/", // Add this line for logout redirect
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <AuthProvider {...cognitoAuthConfig}>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
```

**Important:** Replace `YOUR_AWS_REGION`, `YOUR_USER_POOL_ID`, and `YOUR_CLIENT_ID` with your actual Cognito settings.

**3. Update `App.jsx`:**

Modify your `App.jsx` to use the `useAuth` hook from `react-oidc-context` for authentication and logout.

```javascript
// src/App.jsx
import { useAuth } from "react-oidc-context";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

function App() {
  const auth = useAuth();
  const navigate = useNavigate();

  if (auth.isLoading) {
    return <div>Loading...</div>;
  }

  if (auth.error) {
    return <div>Encountering error... {auth.error.message}</div>;
  }

  return (
    <div>
      <Header isLoggedIn={auth.isAuthenticated} />
      <Routes>
        <Route path="/" element={auth.isAuthenticated ? <Dashboard /> : <Home />} />
        <Route path="/dashboard" element={auth.isAuthenticated ? <Dashboard /> : <Login />} />
        <Route path="/login" element={auth.isAuthenticated ? <Dashboard /> : <Login />} />
      </Routes>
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
```

**4. Update `Header.jsx`:**

Modify your `Header.jsx` to use the `useAuth` hook for logout.

```javascript
// src/components/Header.jsx
import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router-dom";

function Header({ isLoggedIn }) {
  const auth = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.signoutRedirect();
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

**5. Remove `cognito.js`:**

You can remove the `cognito.js` file since `react-oidc-context` handles the Cognito interactions.

**Key Changes and Explanation:**

* **`react-oidc-context`:**
    * This library simplifies the OIDC flow, handling the authentication and token management.
    * The `AuthProvider` component wraps your application and provides the authentication context.
    * The `useAuth` hook provides access to the authentication state and methods.
* **`oidc-client-ts`:**
    * This library is a dependency of `react-oidc-context` and handles the low-level OIDC protocol details.
* **Simplified Authentication:**
    * The `auth.signinRedirect()` method initiates the login flow.
    * `auth.signoutRedirect()` handles the logout flow.
* **Conditional Rendering:**
    * The App.jsx file now uses `auth.isAuthenticated` to conditionally render the pages.
    * The Header.jsx file now uses `auth.isAuthenticated` to conditionally render the user dropdown.
* **`post_logout_redirect_uri`:**
    * This is added to the `cognitoAuthConfig` to allow the cognito service to redirect the user after logout.

This update provides a more streamlined and secure way to integrate AWS Cognito with your React application. Remember to replace the placeholder Cognito settings with your actual values.
