import { authMiddleware } from "@/middleware/auth.middleware";
import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    const navigate = useNavigate();
    useEffect(() => {
        const token = authMiddleware();
        if (!token) {
            navigate('/auth/login');
        }
    }, [navigate]);
    return (
        <div>
            <Outlet />
            {children}
        </div>
    );
}