import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Pencil } from "lucide-react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function ProjectDetails() {

    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showApplicationForm, setShowApplicationForm] = useState(false);
    const [applicationMessage, setApplicationMessage] = useState("");
    const [applicationSuccess, setApplicationSuccess] = useState("");
    const [applicationError, setApplicationError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // CHECK PROJECT OWNER
    const isOwner =
        String(project?.owner?._id || project?.owner) ===
        String(user?._id || user?.id);

    const isAdmin = user?.role === "admin";

    // FETCH PROJECT
    useEffect(() => {
        fetchProject();
    }, [id]);

    const fetchProject = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get(`/projects/${id}`);

            const projectData =
                response.data.project ||
                response.data.data ||
                response.data;

            setProject(projectData);

        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load project"
            );
        } finally {
            setLoading(false);
        }
    };

    // APPLY FOR PROJECT
    const handleApply = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);
            setApplicationError("");
            setApplicationSuccess("");

            await API.post("/applications", {
                projectId: id,
                message: applicationMessage
            });

            setApplicationSuccess(
                "Your application has been submitted successfully!"
            );

            setApplicationMessage("");
            setShowApplicationForm(false);

        } catch (err) {
            setApplicationError(
                err.response?.data?.message ||
                "Failed to submit application"
            );
        } finally {
            setSubmitting(false);
        }
    };

    // LOADING
    if (loading) {
        return (
            <>
                <Navbar />

                <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                    Loading project...
                </div>
            </>
        );
    }

    // ERROR
    if (error || !project) {
        return (
            <>
                <Navbar />

                <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center">
                    <p className="text-red-400 mb-4">
                        {error || "Project not found"}
                    </p>

                    <button
                        onClick={() => navigate("/projects")}
                        className="bg-blue-600 px-5 py-2 rounded-lg"
                    >
                        Back to Projects
                    </button>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white">

                {/* BACK TO PROJECTS */}
                <div className="px-8 pt-6">
                    <button
                        onClick={() => navigate("/projects")}
                        className="flex items-center gap-2 text-slate-300 hover:text-white"
                    >
                        <ArrowLeft size={18} />
                        Back to Projects
                    </button>
                </div>

                {/* MAIN CONTENT */}
                <main className="max-w-4xl mx-auto px-8 py-12">

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

                        <h2 className="text-3xl font-bold mb-4">
                            {project.title}
                        </h2>

                        <p className="text-blue-400 mb-6">
                            {project.category || "General"}
                        </p>

                        <h3 className="text-xl font-semibold mb-2">
                            Description
                        </h3>

                        <p className="text-slate-400 mb-6">
                            {project.description || "No description available."}
                        </p>

                        <h3 className="text-xl font-semibold mb-2">
                            Technologies
                        </h3>

                        <p className="text-slate-400 mb-6">
                            {Array.isArray(project.technologies)
                                ? project.technologies.join(", ")
                                : project.technologies || "Not specified"}
                        </p>

                        <h3 className="text-xl font-semibold mb-2">
                            Required Skills
                        </h3>

                        <p className="text-slate-400 mb-6">
                            {Array.isArray(project.requiredSkills)
                                ? project.requiredSkills.join(", ")
                                : project.requiredSkills || "Not specified"}
                        </p>

                        {/* TEAM SIZE AND DEADLINE */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <h3 className="font-semibold mb-2">
                                    Team Size
                                </h3>

                                <p className="text-slate-400">
                                    {project.teamSize || "Not specified"}
                                </p>
                            </div>

                            <div>
                                <h3 className="font-semibold mb-2">
                                    Deadline
                                </h3>

                                <p className="text-slate-400">
                                    {project.deadline
                                        ? new Date(project.deadline).toLocaleDateString()
                                        : "Not specified"}
                                </p>
                            </div>

                        </div>

                        {/* PROJECT OWNER */}
                        {project.owner && (
                            <div className="mt-6">
                                <h3 className="font-semibold mb-2">
                                    Project Owner
                                </h3>

                                <p className="text-slate-400">
                                    {project.owner.name || "Project Owner"}
                                </p>
                            </div>
                        )}

                        {/* OWNER ACTION BUTTONS */}
                        {(isOwner || isAdmin) && (
                            <div className="flex flex-wrap gap-4 mt-8">

                                <button
                                    onClick={() =>
                                        navigate(`/projects/${id}/edit`)
                                    }
                                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
                                >
                                    <Pencil size={18} />
                                    Edit Project
                                </button>

                                <button
                                    onClick={() =>
                                        navigate(`/projects/${id}/applications`)
                                    }
                                    className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold"
                                >
                                    <Users size={20} />
                                    Manage Applications
                                </button>

                            </div>
                        )}

                        {/* APPLICATION SUCCESS */}
                        {applicationSuccess && (
                            <p className="text-green-400 mt-6">
                                {applicationSuccess}
                            </p>
                        )}

                        {/* APPLY BUTTON - NON OWNER */}
                        {!isOwner && !isAdmin && (
                            <div className="mt-8">
                                <button
                                    onClick={() => {
                                        setApplicationError("");
                                        setApplicationSuccess("");
                                        setShowApplicationForm(true);
                                    }}
                                    className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
                                >
                                    Apply to Join
                                </button>
                            </div>
                        )}

                        {/* APPLICATION FORM */}
                        {showApplicationForm && (
                            <form
                                onSubmit={handleApply}
                                className="mt-8 p-6 bg-slate-800 rounded-xl border border-slate-700"
                            >
                                <h3 className="text-xl font-semibold mb-4">
                                    Submit Your Application
                                </h3>

                                {applicationError && (
                                    <p className="text-red-400 mb-4">
                                        {applicationError}
                                    </p>
                                )}

                                <label className="block text-slate-300 mb-2">
                                    Application Message
                                </label>

                                <textarea
                                    value={applicationMessage}
                                    onChange={(e) =>
                                        setApplicationMessage(e.target.value)
                                    }
                                    placeholder="Tell the project owner why you want to join..."
                                    rows="4"
                                    required
                                    className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500"
                                />

                                <div className="flex gap-4 mt-5">

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg disabled:opacity-50"
                                    >
                                        {submitting
                                            ? "Submitting..."
                                            : "Submit Application"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowApplicationForm(false)
                                        }
                                        className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-lg"
                                    >
                                        Cancel
                                    </button>

                                </div>
                            </form>
                        )}

                    </div>
                </main>
            </div>
        </>
    );
}

export default ProjectDetails;