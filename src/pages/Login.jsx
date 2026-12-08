import { useState } from "react";
import { Button } from "../components/ui/button";

export default function Login({
  initialMode = "login",
  onAuthenticated,
  onModeChange,
}) {
  const [mode, setMode] = useState(initialMode);
  const [username, setUsername] = useState();
  const [password, setPassword] = useState();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (mode === "register") {
        const response = await fetch("https://dummyjson.com/users/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            username,
            password,
          }),
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Registration failed.");
        }

        setSuccess(
          "Registration succeeded. DummyJSON simulates user creation, so the new account cannot be used to log in. Use an existing demo account instead.",
        );
        return;
      }

      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed. Check your credentials.",
        );
      }
      if (!data.accessToken) {
        throw new Error("Login response did not include an access token.");
      }

      let authenticatedUser = data;
      if (!authenticatedUser.role) {
        const profileResponse = await fetch(
          `https://dummyjson.com/users/${authenticatedUser.id}`,
        );
        const profile = await profileResponse.json();

        if (!profileResponse.ok) {
          throw new Error(profile.message || "Unable to verify your role.");
        }

        authenticatedUser = { ...authenticatedUser, ...profile };
      }

      onAuthenticated(authenticatedUser);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    onModeChange?.(nextMode);
    setError("");
    setSuccess("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-slate-900">
          {mode === "register" ? "Create an account" : "Log in to DibiEdu"}
        </h1>

        {error && (
          <div
            role="alert"
            className="p-3 bg-rose-50 text-rose-700 text-sm rounded-lg border border-rose-200"
          >
            {error}
          </div>
        )}
        {success && (
          <div
            role="status"
            className="p-3 bg-emerald-50 text-emerald-800 text-sm rounded-lg border border-emerald-200"
          >
            {success}
          </div>
        )}

        {mode === "register" && (
          <>
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                First name
              </label>
              <input
                id="firstName"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Last name
              </label>
              <input
                id="lastName"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                required
              />
            </div>
          </>
        )}

        <div>
          <label
            htmlFor="username"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            required
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            required
          />
        </div>

        <Button type="submit" disabled={loading} className="w-full">
          {loading
            ? "Please wait..."
            : mode === "register"
              ? "Register"
              : "Log In"}
        </Button>

        <p className="text-sm text-center text-slate-600">
          {mode === "register"
            ? "Already have an account? "
            : "Need an account? "}
          <button
            type="button"
            onClick={() =>
              switchMode(mode === "register" ? "login" : "register")
            }
            className="text-indigo-600 font-medium hover:underline"
          >
            {mode === "register" ? "Log in" : "Register"}
          </button>
        </p>
      </form>
    </div>
  );
}
