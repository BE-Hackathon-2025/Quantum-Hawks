// src/app/Router.jsx
import { createBrowserRouter } from "react-router-dom";
import App from "@/App";
import Login from "@/features/auth/Login";
import DashboardStudent from "@/features/dashboard/DashboardStudent";
import DashboardNurse from "@/features/dashboard/DashboardNurse";
import ProtectedRoute from "@/components/ProtectedRoute";

export const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute roles={["Student"]}>
            <DashboardStudent />
          </ProtectedRoute>
        ),
      },
      {
        path: "staff",
        element: (
          <ProtectedRoute roles={["Nurse", "Staff", "Admin"]}>
            <DashboardNurse />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
