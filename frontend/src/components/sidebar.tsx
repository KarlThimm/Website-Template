import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkBase =
    "block rounded-lg px-3 py-2 text-sm font-medium transition";
  const active =
    "bg-gray-900 text-white";
  const inactive =
    "text-gray-700 hover:bg-gray-100";

  return (
    <aside className="sticky top-0 h-screen w-64 shrink-0 border-r bg-white">
      <div className="flex h-full flex-col p-4">
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-3 py-2 text-white">
            <span className="text-base font-bold">FatLete</span>
          </span>
        </div>

        <nav className="space-y-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : inactive}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/athletes"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : inactive}`
            }
          >
            Create a Post
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : inactive}`
            }
          >
            Settings
          </NavLink>
        </nav>

        <div className="mt-auto pt-6 text-xs text-gray-500">
          <p className="leading-relaxed">
            © {new Date().getFullYear()} FatLete
          </p>
        </div>
      </div>
    </aside>
  );
}
