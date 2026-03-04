import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../store/AuthContext.tsx';

export default function PrivateRoute() {
    const { accessToken } = useAuth();

    if (!accessToken) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
