import React, { useState } from "react";

export default function Settings() {
  const [email, setEmail] = useState("admin@email.com");
  const [notify, setNotify] = useState(true);

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <div className="bg-white rounded shadow p-6 max-w-lg">
        <h2 className="text-lg font-semibold mb-4">Account Settings</h2>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={notify}
              onChange={() => setNotify(!notify)}
              className="mr-2"
              id="notify"
            />
            <label htmlFor="notify" className="text-sm text-gray-700">
              Enable email notifications
            </label>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
