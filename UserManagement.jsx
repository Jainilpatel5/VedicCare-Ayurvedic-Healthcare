import { useState } from "react";

const UserManagement = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Dr. Ananya Joshi",
      role: "Doctor",
      status: "Pending Verification",
    },
    {
      id: 2,
      name: "Dr. Rahul Mehta",
      role: "Doctor",
      status: "Verified",
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Patient",
      status: "Active",
    },
    {
      id: 4,
      name: "Neha Sharma",
      role: "Patient",
      status: "Active",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, status: newStatus } : user
      )
    );
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            User Management
          </h1>
          <p className="mt-2 text-gray-600">
            Manage doctors and patients on the platform.
          </p>
        </div>
      </section>

      {/* ================= USER TABLE ================= */}
      <section className="section">
        <div className="container">
          <div className="card p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b last:border-none">
                    <td className="py-3">{user.name}</td>
                    <td className="py-3">{user.role}</td>
                    <td
                      className={`py-3 font-medium ${
                        user.status === "Verified"
                          ? "text-emerald-600"
                          : user.status === "Pending Verification"
                          ? "text-yellow-600"
                          : "text-gray-600"
                      }`}
                    >
                      {user.status}
                    </td>
                    <td className="py-3 space-x-2">
                      {user.role === "Doctor" &&
                        user.status === "Pending Verification" && (
                          <>
                            <button
                              onClick={() =>
                                updateStatus(user.id, "Verified")
                              }
                              className="text-sm text-emerald-600 hover:underline"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() =>
                                updateStatus(user.id, "Rejected")
                              }
                              className="text-sm text-red-500 hover:underline"
                            >
                              Reject
                            </button>
                          </>
                        )}

                      <button
                        onClick={() =>
                          updateStatus(user.id, "Blocked")
                        }
                        className="text-sm text-gray-500 hover:underline"
                      >
                        Block
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default UserManagement;
