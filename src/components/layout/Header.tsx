
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LogOut, Bell, UserCircle } from "lucide-react";
import type { AppDispatch, RootState } from "../../app/store";
import { logout } from "../../features/auth/authSlice";

function Header() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Store Management
        </h2>
        <p className="text-xs text-slate-500">
          Manage your inventory and operations
        </p>
      </div>

      <div className="flex items-center gap-5">
        <button
          type="button"
          className="text-slate-500 hover:text-blue-600"
          aria-label="Notifications"
        >
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-3 border-l pl-5 border-slate-200">
          <UserCircle size={34} className="text-slate-500" />

          <div>
            <p className="text-sm font-semibold text-slate-800">
              {user?.username}
            </p>
            <p className="text-xs text-slate-500">
              {user?.role?.replace("_", " ")}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="ml-2 text-slate-500 hover:text-red-600"
          >
            <LogOut size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
