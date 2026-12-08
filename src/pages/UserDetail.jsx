import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";

export default function UserDetail({ userId, token, onBack }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchUser = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || "Failed to fetch user details.");
        }
        const data = await response.json();
        if (active) setUser(data);
      } catch (requestError) {
        if (active) setError(requestError.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchUser();
    return () => {
      active = false;
    };
  }, [token, userId]);

  if (loading) {
    return <p className="mx-auto max-w-3xl p-8">Loading user details...</p>;
  }
  if (error) {
    return (
      <main className="mx-auto max-w-3xl px-4 pb-12">
        <Button onClick={onBack}>Back to users</Button>
        <p role="alert" className="text-rose-700">
          Error: {error}
        </p>
      </main>
    );
  }
  if (!user) return null;

  return (
    <main className="mx-auto max-w-3xl px-4 pb-12">
      <Button onClick={onBack}>Back to users</Button>
      <section className="mt-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <img
            src={user.image}
            alt={`${user.firstName} ${user.lastName}`}
            className="h-24 w-24 rounded-full object-cover"
          />
          <div>
            <h1 className="text-3xl font-bold">
              {user.firstName} {user.lastName}
            </h1>
            <p className="text-slate-600">{user.email}</p>
            <p className="text-slate-600">
              {
                (user.role =
                  user.role === "moderator"
                    ? "teacher"
                    : user.role === "user"
                      ? "student"
                      : user.role)
              }
            </p>
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Username</dt>
            <dd>{user.username}</dd>
          </div>
          <div>
            <dt className="font-semibold">Phone</dt>
            <dd>{user.phone}</dd>
          </div>
          <div>
            <dt className="font-semibold">Age</dt>
            <dd>{user.age}</dd>
          </div>
          <div>
            <dt className="font-semibold">Company</dt>
            <dd>{user.company?.name}</dd>
          </div>
          <div>
            <dt className="font-semibold">Address</dt>
            <dd>
              {[user.address?.address, user.address?.city, user.address?.state]
                .filter(Boolean)
                .join(", ")}
            </dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
