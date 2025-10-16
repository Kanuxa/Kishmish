import { signOut } from "firebase/auth";
import { ChevronRight, X } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { auth } from "../../firebase";
import { useUser } from "../../contexts/UserContext";
import ProfileImage from "../ProfileImage";

const Sidebar = ({ isOpen, onClose }) => {
  const { userData } = useUser();
  const navigate = useNavigate();

  const navItems = [
    { id: "jobs", label: "İş tap" },
    { id: "talent", label: "İş təklif et" },
    { id: "network", label: "Network" },
    { id: "messages", label: "Mesajlar" },
    { id: "leaders", label: "Liderlər" },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.info("Logged out successfully");
    } catch (err) {
      console.error(err);
      toast.error("Logout failed");
    }
  };

  return (
    <aside
      className={`w-[100dvw] sticky inset-0 md:w-64 z-40 bg-white pt-6 pb-4 px-4 shadow-lg shadow-gray-200 h-screen max-h-screen flex flex-col transition-transform duration-500 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
      aria-label="Sidebar navigation"
    >
      {/* Logo + Close */}
      <div className="flex justify-between items-start">
        <img
          src="/images/logo.png"
          alt="Kishmish Logo"
          className="h-26 w-auto object-contain"
        />{" "}
        <button
          onClick={onClose}
          aria-label="Close sidebar"
          className="md:hidden p-2 rounded-full hover:bg-gray-100 text-gray-600"
        >
          <X size={24} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mt-8 flex-grow overflow-y-scroll">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={`/${item.id}`}
            onClick={() => {
              if (window.innerWidth < 768) {
                onClose();
              }
            }}
            className={({ isActive }) =>
              `block w-full text-left px-4 py-2 rounded-lg transition font-medium ${
                isActive
                  ? "bg-green-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Profile */}
      <div className="space-y-3 flex flex-col">
        <div className="w-full h-px bg-gray-300"></div>
        {userData && (
          <button
            onClick={() => {
              navigate(`/profile/${userData.id}`);
              if (window.innerWidth < 768) {
                onClose();
              }
            }}
            className="flex gap-2 items-center"
          >
            <ProfileImage src={userData?.profileImage} />
            <div className="flex flex-col items-start justify-center overflow-hidden">
              <p className="font-medium text-lg truncate">{userData.name}</p>
              <p className="text-gray-500 text-sm truncate">{userData.email}</p>
            </div>
          </button>
        )}

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
        >
          Log Out
        </button>
      </div>

      {/* Collapse Button */}
      <div className="absolute bottom-1/2 md:bottom-4 right-0 translate-x-full">
        <button
          onClick={onClose}
          aria-label="Collapse sidebar"
          className="p-2 bg-white/50 border border-gray-200 border-l-0 rounded-r-lg text-gray-600 hover:text-green-500 transition"
        >
          <ChevronRight
            size={22}
            className={`transition-transform duration-500 ease-in-out ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
