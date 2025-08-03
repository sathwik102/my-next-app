"use client";
import { useEffect, useState } from "react";

// 1. Define the User type
type User = {
  id: number;
  name: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
  };
  company: {
    name: string;
  };
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // 2. Fetch users from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data: User[]) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-600 mb-10 text-center">
          Users List
        </h1>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-lg shadow animate-pulse space-y-4"
                >
                  <div className="h-6 bg-gray-300 rounded w-2/3" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-5/6" />
                </div>
              ))
            : users.map((user) => (
                <div
                  key={user.id}
                  className="bg-white p-6 rounded-lg shadow hover:shadow-md transition"
                >
                  <h2 className="text-xl font-semibold text-gray-800">
                    {user.name}
                  </h2>
                  <p className="text-gray-600 text-sm mb-2">{user.email}</p>
                  <p className="text-gray-500 text-sm">
                    <span className="font-medium">Address:</span>{" "}
                    {user.address.suite}, {user.address.street},{" "}
                    {user.address.city}
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    <span className="font-medium">Company:</span>{" "}
                    {user.company.name}
                  </p>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}
