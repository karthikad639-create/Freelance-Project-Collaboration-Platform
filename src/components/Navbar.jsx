import { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    FolderKanban,
    Users,
    ClipboardList,
    TrendingUp,
    Bell,
    UserCircle,
    LogOut,
    FileText,
    Menu,
    X
} from "lucide-react";

import { AuthContext } from "../context/AuthContext";
import API from "../services/api";

function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [unreadCount, setUnreadCount] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // FETCH UNREAD NOTIFICATION COUNT
    useEffect(() => {
        const fetchUnreadCount = async () => {
            try {
                const response = await API.get("/notifications");
                setUnreadCount(response.data.unreadCount || 0);
            } catch (error) {
                console.error(
                    "Failed to fetch notification count:",
                    error
                );
            }
        };

        fetchUnreadCount();
    }, []);

    const handleLogout = () => {
        setMobileMenuOpen(false);
        logout();
        navigate("/login");
    };

    const handleNavigation = (path) => {
        setMobileMenuOpen(false);
        navigate(path);
    };

    const navLinks = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Projects",
            path: "/projects",
            icon: FolderKanban
        },
        {
            name: "Teams",
            path: "/teams",
            icon: Users
        },
        {
            name: "Tasks",
            path: "/tasks",
            icon: ClipboardList
        },
        {
            name: "My Applications",
            path: "/my-applications",
            icon: FileText
        },
        {
            name: "Progress",
            path: "/progress",
            icon: TrendingUp
        },
        {
            name: "Profile",
            path: "/profile",
            icon: UserCircle
        }
    ];

    // REUSABLE NAVIGATION LINKS
    const renderNavLinks = (mobile = false) => (
        navLinks.map((link) => {
            const Icon = link.icon;

            return (
                <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                        `flex items-center gap-2 text-sm font-medium transition ${
                            mobile ? "py-3 px-3 rounded-lg" : ""
                        } ${
                            isActive
                                ? "text-blue-400 bg-slate-800"
                                : "text-gray-300 hover:text-blue-400 hover:bg-slate-800"
                        }`
                    }
                >
                    <Icon size={18} />
                    {link.name}
                </NavLink>
            );
        })
    );

    // NOTIFICATION BUTTON
    const NotificationButton = () => (
        <button
            onClick={() => handleNavigation("/notifications")}
            className="relative text-gray-300 hover:text-blue-400 transition"
            title="Notifications"
        >
            <Bell size={22} />

            {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                    {unreadCount > 99 ? "99+" : unreadCount}
                </span>
            )}
        </button>
    );

    return (
        <nav className="bg-slate-900 border-b border-slate-700 px-4 md:px-6 py-4">

            <div className="max-w-7xl mx-auto">

                {/* TOP NAVBAR */}
                <div className="flex items-center justify-between">

                    {/* LOGO */}
                    <h1
                        onClick={() => handleNavigation("/dashboard")}
                        className="text-xl md:text-2xl font-bold text-blue-400 cursor-pointer whitespace-nowrap"
                    >
                        Collab Connect
                    </h1>

                    {/* DESKTOP NAVIGATION */}
                    <div className="hidden lg:flex items-center gap-4 xl:gap-5">

                        {renderNavLinks()}

                        <NotificationButton />

                        <span className="text-gray-300 text-sm whitespace-nowrap">
                            {user?.name || "User"}
                        </span>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition whitespace-nowrap"
                        >
                            <LogOut size={17} />
                            Logout
                        </button>

                    </div>

                    {/* TABLET AND MOBILE MENU BUTTON */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="lg:hidden text-gray-300 hover:text-blue-400 transition p-2"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? (
                            <X size={27} />
                        ) : (
                            <Menu size={27} />
                        )}
                    </button>

                </div>

                {/* MOBILE AND TABLET MENU */}
                {mobileMenuOpen && (
                    <div className="lg:hidden mt-4 pt-4 border-t border-slate-700">

                        <div className="flex flex-col gap-2">

                            {renderNavLinks(true)}

                            {/* MOBILE NOTIFICATIONS */}
                            <button
                                onClick={() => handleNavigation("/notifications")}
                                className="flex items-center gap-3 text-gray-300 hover:text-blue-400 hover:bg-slate-800 py-3 px-3 rounded-lg text-sm transition"
                            >
                                <Bell size={18} />
                                Notifications

                                {unreadCount > 0 && (
                                    <span className="bg-red-600 text-white text-xs font-bold min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                                        {unreadCount > 99 ? "99+" : unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* USER NAME */}
                            <div className="flex items-center gap-3 text-gray-300 py-3 px-3 border-t border-slate-700 mt-2">
                                <UserCircle size={20} />
                                <span className="text-sm">
                                    {user?.name || "User"}
                                </span>
                            </div>

                            {/* LOGOUT */}
                            <button
                                onClick={handleLogout}
                                className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg text-sm transition mt-2"
                            >
                                <LogOut size={17} />
                                Logout
                            </button>

                        </div>

                    </div>
                )}

            </div>
        </nav>
    );
}

export default Navbar;