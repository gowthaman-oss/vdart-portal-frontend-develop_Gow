// src/pages/Home.jsx
import { useNavigate } from "react-router-dom";
import LogoWithName from "../components/LogoWithName";


function Home() {
    const navigate = useNavigate();

    return (
      <div className="min-h-screen min-w-screen flex justify-center items-center px-4">
        <div className="w-full max-w-md bg-base-100 rounded-2xl p-8 flex flex-col items-center">
          <LogoWithName
            direction="col"
            logoClass="h-20 w-auto mb-8"
            textClass="text-3xl md:text-4xl"
          />
        </div>
        
        <div className="flex flex-col items-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-base-content text-center">Welcome to VDart One</h1>
          <p className="text-base-content/70 mb-10 text-center text-lg">
            Access all VDart tools and resources in one place.
          </p>
          <button
            className="btn btn-active text-lg w-25 rounded-xl font-semibold py-1 focus:outline-none focus:ring-2 focus:ring-primary/50"
            onClick={() => navigate("/dashboard")}
          >
            Login
          </button>
        </div>
      </div>
    );
}

export default Home;