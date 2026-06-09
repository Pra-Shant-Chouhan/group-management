import { createBrowserRouter, RouterProvider } from "react-router"
import AuthLayout from "../layouts/AuthLayout"
import Login from "../../features/auth/ui/pages/Login"
import Register from "../../features/auth/ui/pages/Register"
import DashboardLayout from "../layouts/DashboardLayout"
import HomePage from "../../features/dashboard/ui/pages/Home"

const AppRoutes = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <AuthLayout />,
            children: [
                {
                    path: "",
                    element: <Login />
                },
                {
                    path: "register",
                    element: <Register />
                }
            ]
            // <HomePage />
        },
        {
            path: "/home",
            element: <DashboardLayout />,
            children: [
                {
                    path: "",
                    element: <HomePage />
                }
            ]
        }
    ])
    return <RouterProvider router={router} />
}
export default AppRoutes