//src/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "./store/auth";

export default function ProtectedRoute() {
  const { isAuthed, isHydrated } = useAuth();
  // wait until hydration finished; if not hydrated yet, just render nothing (simple)
  if (!isHydrated) return null;
  return isAuthed ? <Outlet /> : <Navigate to="/login" replace />;
}
