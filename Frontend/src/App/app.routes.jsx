import { createBrowserRouter } from "react-router";
import Login from "../Features/Auth/Pages/Login";
import Register from "../Features/Auth/Pages/Register";
import Dashboard from "../Features/Chat/Pages/Dashboard";
import Protected from "../Features/Auth/components/Protected";

export const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: (
      <Protected>
        <Dashboard />
      </Protected>
    ),
  },
]);
