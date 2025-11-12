import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Heard from "./pages/Heard";
import Cart from "./pages/Cart";
import Upslice from "./pages/Upslice";

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "contact",
                element: <Contact />
            },
            {
                path: "signup",
                element: <Signup />
            },
            {
                path: "register",
                element: <Signin />
            },
            {
                path: "heard",
                element: <Heard />
            },
            {
                path: "cart",
                element: <Cart />
            },
            {
                path: "upslice",
                element: <Upslice />
            }
        ]
    }
])

export default myRouter