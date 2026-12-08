import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";

export default function UsersPage({ token, role }) {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token || (role !== "admin" && role !== "moderator")) return;

    let active = true;
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://dummyjson.com/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || "Failed to fetch users.");
        }
        const data = await response.json();
        if (active) setUsers(data.users);
      } catch (requestError) {
        if (active) setError(requestError.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchUsers();
    return () => {
      active = false;
    };
  }, [token, role]);

  const filteredUsers = users.filter(
    (user) =>
      `${user.firstName} ${user.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      (user.role =
        user.role === "moderator"
          ? "teacher"
          : user.role === "user"
            ? "student"
            : user.role)
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  if (!token) {
    return <p className="mx-auto max-w-4xl p-8">Log in to view users.</p>;
  }
  if (role !== "admin" && role !== "moderator") {
    return (
      <p className="mx-auto max-w-4xl p-8" role="alert">
        You do not have permission to view users.
      </p>
    );
  }
  if (loading) {
    return <p className="mx-auto max-w-4xl p-8">Loading users...</p>;
  }
  if (error)
    return (
      <p role="alert" className="mx-auto max-w-4xl p-8 text-rose-700">
        Error: {error}
      </p>
    );

  return (
    <main className="mx-auto max-w-4xl px-4 pb-12">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="m-0 text-3xl font-bold">
          Users ({filteredUsers.length})
        </h1>
        <input
          aria-label="Search users"
          type="text"
          placeholder="Search by name, role or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 sm:max-w-xs"
        />
      </div>

      {filteredUsers.length === 0 ? (
        <p>No users match your search.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left">
            <thead className="bg-slate-50">
              <tr className="border-b-2 border-slate-200">
                <th className="p-3 sm:p-4">Name</th>
                <th className="p-3 sm:p-4">Email</th>
                <th className="p-3 sm:p-4">Role</th>
                <th className="p-3 sm:p-4">Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-slate-100">
                  <td className="p-3 sm:p-4">
                    {user.firstName} {user.lastName}
                  </td>
                  <td className="p-3 sm:p-4">{user.email}</td>
                  <td className="p-3 sm:p-4">
                    {
                      (user.role =
                        user.role === "moderator"
                          ? "teacher"
                          : user.role === "user"
                            ? "student"
                            : user.role)
                    }
                  </td>
                  <td className="p-3 sm:p-4">
                    <Button onClick={() => navigate(`/users/${user.id}`)}>
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
