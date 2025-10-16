import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { useState } from "react";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Loading from "./components/Loading";
import { LoadingContext } from "./contexts/LoadingContext";
import JobsPage from "./pages/MainPages/JobsPage";
import Layout from "./components/layout/Layout";
import TalentPage from "./pages/MainPages/TalentPage";
import ProfilePage from "./pages/MainPages/ProfilePage";
import NetworkPage from "./pages/MainPages/NetworkPage";
import LoginPage from "./pages/AuthPages/LoginPage";
import SignUpPage from "./pages/AuthPages/SignUpPage";
import LandingPage from "./pages/MainPages/LandingPage";
import useCurrentUser from "./hooks/useCurrentUser";
import { UserContext, useUser } from "./contexts/UserContext";
import MessagesPage from "./pages/MainPages/MessagesPage";

const ProtectedRoute = ({ children }) => {
  const { userData, userLoading } = useUser();

  if (userLoading) return <Loading />;

  if (!userData || userData.email !== "admin@admin.com") {
    return <Navigate to="/login-admin" replace />;
  }

  return children;
};

const AuthRoute = ({ children }) => {
  const { userData, userLoading } = useUser();

  if (userLoading) return <Loading />;

  if (!userData) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const NonAuthRoute = ({ children }) => {
  const { userData, userLoading } = useUser();

  if (userLoading) return <Loading />;

  if (userData) {
    return <Navigate to="/jobs" replace />;
  }

  return children;
};

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [userData, userLoading, updateUser, reloadUser] = useCurrentUser();

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <NonAuthRoute>
          <LandingPage />
        </NonAuthRoute>
      ),
    },
    {
      path: "/login",
      element: (
        <NonAuthRoute>
          <LoginPage />
        </NonAuthRoute>
      ),
    },
    {
      path: "/signup",
      element: (
        <NonAuthRoute>
          <SignUpPage />
        </NonAuthRoute>
      ),
    },
    {
      path: "/jobs",
      element: (
        <AuthRoute>
          <Layout>
            <JobsPage />
          </Layout>
        </AuthRoute>
      ),
    },
    {
      path: "/talent",
      element: (
        <AuthRoute>
          <Layout>
            <TalentPage />
          </Layout>
        </AuthRoute>
      ),
    },
    {
      path: "/profile/:userId",
      element: (
        <AuthRoute>
          <Layout>
            <ProfilePage />
          </Layout>
        </AuthRoute>
      ),
    },
    {
      path: "/network",
      element: (
        <AuthRoute>
          <Layout>
            <NetworkPage />
          </Layout>
        </AuthRoute>
      ),
    },
    {
      path: "/messages",
      element: (
        <AuthRoute>
          <Layout>
            <MessagesPage />
          </Layout>
        </AuthRoute>
      ),
    },
    {
      path: "*",
      element: (
        <AuthRoute>
          <Layout>
            <JobsPage />
          </Layout>
        </AuthRoute>
      ),
    },
  ]);

  return (
    <UserContext.Provider
      value={{ userData, userLoading, updateUser, reloadUser }}
    >
      <LoadingContext.Provider value={{ isLoading, setIsLoading }}>
        <ToastContainer
          position="top-right"
          stacked
          newestOnTop={false}
          autoClose={3000}
          hideProgressBar={true}
        />

        <RouterProvider router={router} />

        {isLoading && <Loading />}
      </LoadingContext.Provider>
    </UserContext.Provider>
  );
}

export default App;
