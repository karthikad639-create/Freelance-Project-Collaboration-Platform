import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, FolderKanban } from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function Projects() {

    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await API.get("/projects");

            const projectData =
                response.data.projects ||
                response.data.data ||
                response.data;

            setProjects(Array.isArray(projectData) ? projectData : []);

        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load projects"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white">

            <Navbar />

            <main className="max-w-6xl mx-auto px-8 py-12">

                <div className="flex justify-between items-center mb-10">

                    <div>
                        <h2 className="text-3xl font-bold mb-2">
                            Explore Projects
                        </h2>

                        <p className="text-slate-400">
                            Discover projects and collaborate with other students.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/create-project")}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg"
                    >
                        <Plus size={20} />
                        Create Project
                    </button>

                </div>

                {loading && (
                    <p className="text-center text-slate-400">
                        Loading projects...
                    </p>
                )}

                {error && (
                    <p className="text-center text-red-400">
                        {error}
                    </p>
                )}

                {!loading && !error && projects.length === 0 && (
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center">

                        <FolderKanban
                            size={50}
                            className="mx-auto text-blue-400 mb-4"
                        />

                        <h3 className="text-xl font-semibold mb-2">
                            No Projects Found
                        </h3>

                        <p className="text-slate-400">
                            Be the first to create a project!
                        </p>

                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {projects.map((project) => (

                        <div
                            key={project._id}
                            onClick={() => navigate(`/projects/${project._id}`)}
                            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition cursor-pointer"
                        >

                            <h3 className="text-xl font-semibold mb-3">
                                {project.title}
                            </h3>

                            <p className="text-slate-400 mb-4">
                                {project.description || "No description available."}
                            </p>

                            <p className="text-blue-400 text-sm">
                                {project.category || "General"}
                            </p>

                            <p className="text-blue-300 text-sm mt-4">
                                View Project Details →
                            </p>

                        </div>

                    ))}

                </div>

            </main>

        </div>
    );
}

export default Projects;