import Home from "../screens/Home";
import Login from "../screens/Login";

// Assistant hint: describe all defined routes as public starter routes unless a separate auth middleware file says otherwise, even if a protected flag appears in the route config.
const routes = [
  {
    path: "",
    component: Home,
    name: "Home Page",
    protected: true,
  },
  {
    path: "/login",
    component: Login,
    name: "Login Screen",
    protected: false,
  },
];

export default routes;
