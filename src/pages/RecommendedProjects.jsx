import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Sparkles,
    FolderKanban,
    ExternalLink
} from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function RecommendedProjects() {

    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchRecommendations();
    }, []);

    const fetchRecommendations = async () => {
        try {

            const response = await API.get("/projects/recommended");

            setProjects(response.data.projects || []);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Failed to load recommended projects"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white">

                <main className="max-w-6xl mx-auto px-8 py-12">

                    {/* BACK BUTTON */}
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-2 text-slate-400 hover:text-blue-400 mb-8"
                    >
                        <ArrowLeft size={18} />
                        Back to Dashboard
                    </button>

                    {/* PAGE HEADING */}
                    <div className="mb-10">

                        <div className="flex items-center gap-3 mb-3">

                            <Sparkles
                                size={32}
                                className="text-yellow-400"
                            />

                            <h2 className="text-3xl font-bold">
                                Recommended Projects
                            </h2>

                        </div>

                        <p className="text-slate-400">
                            Discover projects that match your skills and interests.
                        </p>

                    </div>

                    {/* LOADING */}
                    {loading && (
                        <p className="text-center text-slate-400">
                            Finding projects that match your skills...
                        </p>
                    )}

                    {/* ERROR */}
                    {error && (
                        <p className="text-center text-red-400">
                            {error}
                        </p>
                    )}

                    {/* EMPTY STATE */}
                    {!loading && !error && projects.length === 0 && (

                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center">

                            <FolderKanban
                                size={50}
                                className="mx-auto text-blue-400 mb-4"
                            />

                            <h3 className="text-xl font-semibold mb-2">
                                No Recommendations Yet
                            </h3>

                            <p className="text-slate-400 mb-6">
                                Add skills to your profile or explore projects with different technologies.
                            </p>

                            <button
                                onClick={() => navigate("/profile")}
                                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
                            >
                                Update My Skills
                            </button>

                        </div>

                    )}

                    {/* PROJECT CARDS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {projects.map((project) => (

                            <div
                                key={project._id}
                                className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition"
                            >

                                {/* MATCH COUNT */}
                                <div className="flex justify-between items-center mb-4">

                                    <span className="flex items-center gap-2 text-yellow-400 text-sm">
                                        <Sparkles size={16} />
                                        Skill Match
                                    </span>

                                    <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm">
                                        {project.matchCount} Matches
                                    </span>

                                </div>

                                {/* TITLE */}
                                <h3 className="text-xl font-semibold mb-3">
                                    {project.title}
                                </h3>

                                {/* DESCRIPTION */}
                                <p className="text-slate-400 mb-4 line-clamp-3">
                                    {project.description}
                                </p>

                                {/* CATEGORY */}
                                <p className="text-blue-400 text-sm mb-4">
                                    {project.category}
                                </p>

                                {/* MATCHED SKILLS */}
                                <div className="mb-5">

                                    <p className="text-sm text-slate-300 mb-2">
                                        Your Matching Skills
                                    </p>

                                    <div className="flex flex-wrap gap-2">

                                        {project.matchedSkills?.map((skill, index) => (

                                            <span
                                                key={index}
                                                className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs"
                                            >
                                                {skill}
                                            </span>

                                        ))}

                                    </div>

                                </div>

                                {/* REQUIRED SKILLS */}
                                <div className="mb-5">

                                    <p className="text-sm text-slate-300 mb-2">
                                        Required Skills
                                    </p>

                                    <div className="flex flex-wrap gap-2">

                                        {project.requiredSkills?.map((skill, index) => (

                                            <span
                                                key={index}
                                                className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs"
                                            >
                                                {skill}
                                            </span>

                                        ))}

                                    </div>

                                </div>

                                {/* OWNER */}
                                <p className="text-slate-400 text-sm mb-5">
                                    Project Owner: {project.owner?.name || "Unknown"}
                                </p>

                                {/* VIEW PROJECT */}
                                <button
                                    onClick={() => navigate(`/projects/${project._id}`)}
                                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition"
                                >
                                    View Project
                                    <ExternalLink size={16} />
                                </button>

                            </div>

                        ))}

                    </div>

                </main>

            </div>
        </>
    );
}

export default RecommendedProjects;