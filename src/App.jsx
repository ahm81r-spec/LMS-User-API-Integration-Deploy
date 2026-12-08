import ContentsCard from "./components/ContentsCard";
import CoursesCard from "./components/CoursesCard";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import UsersPage from "./pages/UsersPage";
import Login from "./pages/Login";
import Assignments from "./pages/Assignments";
import UserDetail from "./pages/UserDetail";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import ContactUs from "./pages/ContactUs";
import About from "./pages/About";
import Certificate from "./pages/Certificate";
import OnlineMaterial from "./pages/OnlineMaterial";
import { useEffect, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

export default function App() {
  const navigate = useNavigate();
  const [accessToken, setAccessToken] = useState(
    () => localStorage.getItem("accessToken") || "",
  );
  const [user, setUser] = useState(() => ({
    role: localStorage.getItem("userRole") || "",
    name: localStorage.getItem("userName") || "",
    id: Number(localStorage.getItem("userId")) || null,
  }));
  const [authMode, setAuthMode] = useState("login");

  const handleAuthenticated = (authenticatedUser) => {
    const name =
      authenticatedUser.firstName || authenticatedUser.username || "user";
    localStorage.setItem("accessToken", authenticatedUser.accessToken);
    localStorage.setItem("userRole", authenticatedUser.role || "");
    localStorage.setItem("userName", name);
    localStorage.setItem("userId", authenticatedUser.id || "");
    setAccessToken(authenticatedUser.accessToken);
    setUser({
      role: authenticatedUser.role || "",
      name,
      id: authenticatedUser.id || null,
    });
    navigate("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    localStorage.removeItem("userId");
    setAccessToken("");
    setUser({ role: "", name: "", id: null });
    navigate("/");
  };

  const canAccessUsers = user.role === "admin" || user.role === "moderator";
  const canAccessAssignments =
    user.role === "admin" ||
    user.role === "moderator" ||
    (user.role === "user" && Number.isSafeInteger(user.id) && user.id > 0);

  return (
    <>
      <Navbar
        isAuthenticated={Boolean(accessToken)}
        userName={user.name}
        canAccessUsers={canAccessUsers}
        onHome={() => navigate("/")}
        onSignUp={() => {
          setAuthMode("register");
          navigate("/auth");
        }}
        onLogin={() => {
          setAuthMode("login");
          navigate("/auth");
        }}
        onUser={() => navigate("/users")}
        onLogout={handleLogout}
      />

      <ScrollToHash />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <main className="flex flex-col justify-around w-full max-w-[65em] mx-auto px-4">
                <Hero />
                <ContentsCard
                  onOnlineMaterial={() => navigate("/online-material")}
                  isAuthenticated={Boolean(accessToken)}
                  canAccessAssignments={canAccessAssignments}
                  onAssignments={() => navigate("/assignments")}
                  onLoginRequired={() => {
                    setAuthMode("login");
                    navigate("/auth");
                  }}
                  onCertificate={() => navigate("/certificate")}
                />
                <CoursesCard />
              </main>
              <Footer />
            </>
          }
        />
        <Route
          path="/users"
          element={
            accessToken ? (
              <UsersPage token={accessToken} role={user.role} />
            ) : (
              <Login
                initialMode="login"
                onAuthenticated={handleAuthenticated}
              />
            )
          }
        />
        <Route
          path="/users/:userId"
          element={
            accessToken ? (
              canAccessUsers ? (
                <UserDetailRoute
                  token={accessToken}
                  onBack={() => navigate("/users")}
                />
              ) : (
                <p role="alert" className="mx-auto max-w-4xl p-8 text-rose-700">
                  You do not have permission to view users.
                </p>
              )
            ) : (
              <Login
                initialMode="login"
                onAuthenticated={handleAuthenticated}
              />
            )
          }
        />
        <Route
          path="/assignments"
          element={
            !accessToken ? (
              <Navigate to="/auth" replace />
            ) : canAccessAssignments ? (
              <Assignments role={user.role} userId={user.id} />
            ) : (
              <p role="alert" className="mx-auto max-w-4xl p-8 text-rose-700">
                You do not have permission to view assignments.
              </p>
            )
          }
        />
        <Route
          path="/auth"
          element={
            <Login
              key={authMode}
              initialMode={authMode}
              onModeChange={setAuthMode}
              onAuthenticated={handleAuthenticated}
            />
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <>
              <PrivacyPolicy />
              <Footer />
            </>
          }
        />
        <Route
          path="/terms-of-service"
          element={
            <>
              <TermsOfService />
              <Footer />
            </>
          }
        />
        <Route
          path="/contact-us"
          element={
            <>
              <ContactUs />
              <Footer />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <About />
              <Footer />
            </>
          }
        />
        <Route
          path="/certificate"
          element={
            <>
              <Certificate />
              <Footer />
            </>
          }
        />
        <Route
          path="/online-material"
          element={
            <>
              <OnlineMaterial />
              <Footer />
            </>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function UserDetailRoute({ token, onBack }) {
  const { userId } = useParams();
  return <UserDetail userId={userId} token={token} onBack={onBack} />;
}

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [pathname, hash]);

  return null;
}
