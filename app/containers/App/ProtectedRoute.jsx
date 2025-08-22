import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { fetchAuthSession } from '@aws-amplify/auth';

const ProtectedRoute = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if the user is authenticated using fetchAuthSession
        fetchAuthSession()
            .then(session => {
                console.log(session);
                // If session is returned, it means the user is authenticated
                if (session.tokens !== undefined) {
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }
                setLoading(false);
            })
            .catch(() => {
                setIsAuthenticated(false);
                setLoading(false);
            });
    }, []);

    if (loading) return null;

    if (isAuthenticated) {
        window.location.href = '/app';
    }

    return children;

    //   return isAuthenticated ? window.location.href = '/app' : children ;
};

export default ProtectedRoute;
