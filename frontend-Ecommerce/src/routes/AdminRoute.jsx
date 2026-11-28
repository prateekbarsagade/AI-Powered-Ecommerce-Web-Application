import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = () => {
    const { user } = useAuth();
    
    // Check both context state and localStorage for persistence
    const role = user?.role || localStorage.getItem('role');

    if (role !== 'ADMIN') {
        console.warn('Unauthorized access attempt to admin route. Role:', role);
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default AdminRoute;
