import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthLayout from "../layout/AuthLayout";
import DashboardLayout from "../layout/DashboardLayout";
import HomePage from "../../features/dashboard/pages/HomePage";
import Login from "../../features/auth/pages/Login";
import Register from "../../features/auth/pages/Register";

const AppRoutes = () => {
    const router = createBrowserRouter([
      {
        path : "",
        element : <AuthLayout/>,
        children:[
            {
                path : "",
                element : <Login/>
            },
            {
                path : "register",
                element : <Register/>
            }
        ]
      },
      {
       path : "/dashboard",
       element : <DashboardLayout/>,
       children:[
        {
            path: "",
            element : <HomePage/>
        }
       ]
      }
    ])
  return <RouterProvider router={router}/>
}

export default AppRoutes
