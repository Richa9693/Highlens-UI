import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

// Components & Pages
import Beams from "./background/Beams";
import LandingPage from "./pages/Home/Home"; // Correct path
import Login from "./pages/Login";
import Signup from "./pages/Signup";


// ✅ Define router first
export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
]);

// ✅ Render App
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* FIXED BACKGROUND */}
    <div className="fixed inset-0 -z-10">
      <Beams
        beamWidth={2}
        beamHeight={20}
        beamNumber={12}
        lightColor="#ffffff"
        speed={2.5}
        noiseIntensity={2}
        scale={0.3}
        rotation={30}
      />
    </div>

    <RouterProvider router={router} />
  </StrictMode>
);
