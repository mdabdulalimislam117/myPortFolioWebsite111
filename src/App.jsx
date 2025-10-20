import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Desitnations from "./pages/Desitnations";
import PublicRoute from "./route/PublicRoute";
import AuthLayout from "./layout/AuthLayout";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ProtectedRoute from "./route/ProtectedRoute";
import ProfilePage from "./pages/ProfilePage";
import SkillsSection from "./components/sections/SkillSection";
import { ProjectSection } from "./components/sections/ProjectSection";
import JourneySection from "./components/sections/JourneySection";
import ContactSection from "./components/sections/ContactSection";
import About from "./components/sections/About";

const router = createBrowserRouter([
  {
    path: "/auth",
    Component: ()=> {
      return (
        <PublicRoute>
          <AuthLayout />
        </PublicRoute>
      )
    },
    children: [
      {path: "login", Component: Login},
      {path: "signup", Component: Signup},
    ]
  },
  {
    path: "/",
    Component: ()=> {
      return (
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      )
    },
    children: [
      {index: true, Component: Home},
      {path: "about", Component: About },
      {path: "skills", Component: SkillsSection},
      {path: "project", Component: ProjectSection},
      {path: "journey", Component: JourneySection},
      {path: "contact", Component: ContactSection},
      {path: "profile", Component: ProfilePage},
      
    ]
  },

  {path: "*", Component: NotFound},
])

const App = () => <RouterProvider router={router} />

export default App
