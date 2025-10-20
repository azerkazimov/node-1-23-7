import AuthLayout from "@/components/auth.layout";
import Home from "@/pages/home";
import Login from "@/pages/login/login";
import Profile from "@/pages/profile/profile";
import Register from "@/pages/register/register";
import { Outlet } from "react-router-dom";

export const Routes = [
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/auth/register",
        element: <Register />,
    },
    {
        path: "/profile",
        element: <Profile />,
    },
    {
        path: "/auth",
        element: <AuthLayout><Outlet /></AuthLayout>,
        children: [
            {
                path: "/auth/login",
                element: <Login />,
            }
        ],
    },
]