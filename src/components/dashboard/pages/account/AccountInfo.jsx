import { LogOut } from "lucide-react";
import { useState } from "react";
import { logout } from "../../../../services/auth";

function AccountInfo({ user }) {
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);

    try {
      await logout();
      window.location.href = "/";
    } catch {
      setLoggingOut(false);
    }
  }

  return (
    <div className="mt-8">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-xl font-semibold text-white shadow-sm">
          {user?.username?.charAt(0)?.toUpperCase()}
        </div>

        <div>
          <p className="text-xl font-semibold text-gray-900">
            {user?.username}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            {user?.email}
          </p>
        </div>
      </div>

      <div className="mt-6 flex gap-10">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Username
          </p>

          <p className="mt-1 font-medium text-gray-900">
            {user?.username}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Email
          </p>

          <p className="mt-1 font-medium text-gray-900">
            {user?.email}
          </p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="mt-6 flex items-center gap-2 rounded-xl bg-black px-5 py-3 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <LogOut className="h-5 w-5" />
        {loggingOut ? "Logging out..." : "Log out"}
      </button>
    </div>
  );
}

export default AccountInfo;