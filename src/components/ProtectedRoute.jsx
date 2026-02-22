import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const authState = useSelector((state) => state.auth);

  if (!authState) return <p>Loading...</p>;

  const { user, loading } = authState;

  if (loading) return <p>Loading...</p>;

  if (!user) return <Navigate to="/login" />;

  return children;
}

export default ProtectedRoute;