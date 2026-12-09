import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, FolderKanban, User } from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function Teams() {

    const navigate = useNavigate();

    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FETCH MY TEAMS
    useEffect(() => {
        fetchTeams();
    }, []);

    const fetchTeams = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/teams/my");

            const teamData =
                response.data.teams ||
                response.data.team ||
                response.data.data ||
                [];

            setTeams(Array.isArray(teamData) ? teamData : [teamData]);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch teams"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white">

            {/* NAVBAR */}
            <Navbar />

            {/* MAIN CONTENT */}
            <main className="max-w-6xl mx-auto px-8 py-12">

                <div className="mb-10">
                    <h2 className="text-3xl font-bold mb-2">
                        My Teams
                    </h2>

                    <p className="text-slate-400">
                        View your project teams and team members.
                    </p>
                </div>

                {/* LOADING */}
                {loading && (
                    <p className="text-center text-slate-400 py-16">
                        Loading teams...
                    </p>
                )}

                {/* ERROR */}
                {!loading && error && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-5 rounded-xl">
                        {error}
                    </div>
                )}

                {/* EMPTY STATE */}
                {!loading && !error && teams.length === 0 && (
                    <div className="text-center bg-slate-900 border border-slate-800 rounded-2xl p-12">

                        <Users
                            size={48}
                            className="mx-auto text-slate-500 mb-4"
                        />

                        <h3 className="text-xl font-semibold mb-2">
                            No Teams Found
                        </h3>

                        <p className="text-slate-400">
                            You haven't joined any project teams yet.
                        </p>

                        <button
                            onClick={() => navigate("/projects")}
                            className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
                        >
                            Explore Projects
                        </button>

                    </div>
                )}

                {/* TEAM CARDS */}
                {!loading && !error && teams.length > 0 && (

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {teams.map((team) => (

                            <div
                                key={team._id}
                                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition"
                            >

                                <div className="flex items-center gap-3 mb-5">

                                    <div className="bg-blue-600/20 p-3 rounded-xl">
                                        <Users
                                            size={26}
                                            className="text-blue-400"
                                        />
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold">
                                            {team.teamName}
                                        </h3>

                                        <p className="text-sm text-slate-400">
                                            Team
                                        </p>
                                    </div>

                                </div>

                                <p className="text-slate-400 mb-5">
                                    {team.description ||
                                        "No team description available."}
                                </p>

                                {/* PROJECT */}
                                <div className="flex items-center gap-2 mb-4">

                                    <FolderKanban
                                        size={18}
                                        className="text-blue-400"
                                    />

                                    <div>
                                        <p className="text-sm text-slate-500">
                                            Project
                                        </p>

                                        <p className="text-slate-200">
                                            {team.project?.title ||
                                                "Project unavailable"}
                                        </p>
                                    </div>

                                </div>

                                {/* TEAM LEADER */}
                                <div className="flex items-center gap-2 mb-4">

                                    <User
                                        size={18}
                                        className="text-purple-400"
                                    />

                                    <div>
                                        <p className="text-sm text-slate-500">
                                            Team Leader
                                        </p>

                                        <p className="text-slate-200">
                                            {team.leader?.name ||
                                                "Not available"}
                                        </p>
                                    </div>

                                </div>

                                {/* MEMBERS */}
                                <div className="border-t border-slate-800 pt-5 mt-5">

                                    <div className="flex justify-between items-center mb-4">

                                        <h4 className="font-semibold">
                                            Team Members
                                        </h4>

                                        <span className="text-sm text-blue-400">
                                            {team.members?.length || 0} Members
                                        </span>

                                    </div>

                                    <div className="space-y-3">

                                        {team.members?.map((member) => (

                                            <div
                                                key={member._id}
                                                className="flex items-center gap-3"
                                            >

                                                {member.profileImage ? (
                                                    <img
                                                        src={member.profileImage}
                                                        alt={member.name}
                                                        className="w-9 h-9 rounded-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center">
                                                        <User size={18} />
                                                    </div>
                                                )}

                                                <div>
                                                    <p className="text-sm font-medium">
                                                        {member.name}
                                                    </p>

                                                    <p className="text-xs text-slate-500">
                                                        {member.email}
                                                    </p>
                                                </div>

                                            </div>

                                        ))}

                                    </div>

                                </div>

                                {/* VIEW PROJECT */}
                                {team.project?._id && (

                                    <button
                                        onClick={() =>
                                            navigate(`/projects/${team.project._id}`)
                                        }
                                        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold"
                                    >
                                        View Project
                                    </button>

                                )}

                            </div>

                        ))}

                    </div>

                )}

            </main>

        </div>
    );
}

export default Teams;