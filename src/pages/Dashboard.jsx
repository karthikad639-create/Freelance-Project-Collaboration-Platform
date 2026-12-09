import { useNavigate } from "react-router-dom";
import {
    FolderKanban,
    Users,
    ClipboardList,
    TrendingUp,
    UserCircle,
    FileText,
    Search,
    Sparkles,
    Bell
} from "lucide-react";

import Navbar from "../components/Navbar";

function Dashboard() {

    const navigate = useNavigate();

    const dashboardCards = [
        {
            title: "Projects",
            description: "Explore projects and collaborate with other students.",
            icon: FolderKanban,
            path: "/projects"
        },
        {
            title: "Teams",
            description: "View your teams and manage team members.",
            icon: Users,
            path: "/teams"
        },
        {
            title: "Tasks",
            description: "View and manage your assigned tasks.",
            icon: ClipboardList,
            path: "/tasks"
        },
        {
            title: "My Applications",
            description: "Track your project applications.",
            icon: FileText,
            path: "/my-applications"
        },
        {
            title: "Progress",
            description: "Track your project progress.",
            icon: TrendingUp,
            path: "/progress"
        },
        {
            title: "My Profile",
            description: "Manage your personal information and skills.",
            icon: UserCircle,
            path: "/profile"
        },
        {
            title: "Find Teammates",
            description: "Discover students with matching technical skills.",
            icon: Search,
            path: "/find-teammates"
        },
        {
            title: "Recommended Projects",
            description: "Discover projects matching your skills.",
            icon: Sparkles,
            path: "/recommended-projects"
        },
        {
            title: "Notifications",
            description: "View your latest notifications and updates.",
            icon: Bell,
            path: "/notifications"
        }
    ];

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white px-6 py-10">

                <div className="max-w-7xl mx-auto">

                    {/* WELCOME SECTION */}
                    <div className="mb-10">

                        <h1 className="text-3xl md:text-4xl font-bold">
                            Welcome to{" "}
                            <span className="text-blue-400">
                                Collab Connect
                            </span>
                        </h1>

                        <p className="text-slate-400 mt-3">
                            Connect with talented students, collaborate on
                            projects, build teams and track your progress.
                        </p>

                    </div>

                    {/* DASHBOARD HEADING */}
                    <div className="mb-6">
                        <h2 className="text-2xl font-semibold">
                            Your Dashboard
                        </h2>

                        <p className="text-slate-400 mt-1">
                            Choose a section to get started.
                        </p>
                    </div>

                    {/* DASHBOARD CARDS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {dashboardCards.map((card) => {

                            const Icon = card.icon;

                            return (
                                <div
                                    key={card.title}
                                    onClick={() => navigate(card.path)}
                                    className="bg-slate-900 border border-slate-800 rounded-xl p-6 cursor-pointer hover:border-blue-500 hover:-translate-y-1 transition duration-300"
                                >

                                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-5">

                                        <Icon
                                            size={25}
                                            className="text-blue-400"
                                        />

                                    </div>

                                    <h3 className="text-xl font-semibold mb-2">
                                        {card.title}
                                    </h3>

                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        {card.description}
                                    </p>

                                    <p className="text-blue-400 text-sm font-medium mt-5">
                                        Explore →
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                </div>

            </div>
        </>
    );
}

export default Dashboard;