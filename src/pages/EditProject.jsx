import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function EditProject() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        technologies: "",
        requiredSkills: "",
        teamSize: "",
        deadline: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // FETCH PROJECT DETAILS
    useEffect(() => {
        fetchProject();
    }, [id]);

    const fetchProject = async () => {

        try {
            setLoading(true);

            const response = await API.get(`/projects/${id}`);

            const project = response.data.project;

            setFormData({
                title: project.title || "",
                description: project.description || "",
                category: project.category || "",

                technologies: Array.isArray(project.technologies)
                    ? project.technologies.join(", ")
                    : project.technologies || "",

                requiredSkills: Array.isArray(project.requiredSkills)
                    ? project.requiredSkills.join(", ")
                    : project.requiredSkills || "",

                teamSize: project.teamSize || "",

                deadline: project.deadline
                    ? new Date(project.deadline).toISOString().split("T")[0]
                    : ""
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load project"
            );
        } finally {
            setLoading(false);
        }
    };

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // UPDATE PROJECT
    const handleUpdate = async (e) => {

        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const updatedData = {
                ...formData,

                technologies: formData.technologies
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),

                requiredSkills: formData.requiredSkills
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),

                teamSize: Number(formData.teamSize)
            };

            const response = await API.put(
                `/projects/${id}`,
                updatedData
            );

            setSuccess(
                response.data.message ||
                "Project updated successfully!"
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to update project"
            );
        } finally {
            setSaving(false);
        }
    };

    // DELETE PROJECT
    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project? This action cannot be undone."
        );

        if (!confirmDelete) return;

        try {
            setDeleting(true);
            setError("");

            await API.delete(`/projects/${id}`);

            alert("Project deleted successfully!");

            navigate("/projects");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete project"
            );
        } finally {
            setDeleting(false);
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white">

                {/* LOADING */}
                {loading ? (

                    <div className="flex items-center justify-center py-32">
                        Loading project...
                    </div>

                ) : (

                    <>
                        {/* BACK TO PROJECT */}
                        <div className="max-w-3xl mx-auto px-8 pt-6">

                            <button
                                onClick={() => navigate(`/projects/${id}`)}
                                className="flex items-center gap-2 text-slate-300 hover:text-white"
                            >
                                <ArrowLeft size={18} />
                                Back to Project
                            </button>

                        </div>

                        {/* MAIN CONTENT */}
                        <main className="max-w-3xl mx-auto px-8 py-12">

                            <h2 className="text-3xl font-bold mb-3">
                                Edit Project
                            </h2>

                            <p className="text-slate-400 mb-8">
                                Update your project details.
                            </p>

                            {/* SUCCESS MESSAGE */}
                            {success && (
                                <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-lg mb-6">
                                    {success}
                                </div>
                            )}

                            {/* ERROR MESSAGE */}
                            {error && (
                                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg mb-6">
                                    {error}
                                </div>
                            )}

                            {/* EDIT FORM */}
                            <form
                                onSubmit={handleUpdate}
                                className="bg-slate-900 border border-slate-800 rounded-xl p-8 space-y-5"
                            >

                                {/* TITLE */}
                                <div>
                                    <label className="block mb-2 font-medium">
                                        Project Title
                                    </label>

                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
                                    />
                                </div>

                                {/* DESCRIPTION */}
                                <div>
                                    <label className="block mb-2 font-medium">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="4"
                                        required
                                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
                                    />
                                </div>

                                {/* CATEGORY */}
                                <div>
                                    <label className="block mb-2 font-medium">
                                        Category
                                    </label>

                                    <input
                                        type="text"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
                                    />
                                </div>

                                {/* TECHNOLOGIES */}
                                <div>
                                    <label className="block mb-2 font-medium">
                                        Technologies
                                    </label>

                                    <input
                                        type="text"
                                        name="technologies"
                                        value={formData.technologies}
                                        onChange={handleChange}
                                        placeholder="React, Node.js, MongoDB"
                                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
                                    />
                                </div>

                                {/* REQUIRED SKILLS */}
                                <div>
                                    <label className="block mb-2 font-medium">
                                        Required Skills
                                    </label>

                                    <input
                                        type="text"
                                        name="requiredSkills"
                                        value={formData.requiredSkills}
                                        onChange={handleChange}
                                        placeholder="JavaScript, React, Python"
                                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
                                    />
                                </div>

                                {/* TEAM SIZE */}
                                <div>
                                    <label className="block mb-2 font-medium">
                                        Team Size
                                    </label>

                                    <input
                                        type="number"
                                        name="teamSize"
                                        value={formData.teamSize}
                                        onChange={handleChange}
                                        min="1"
                                        required
                                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
                                    />
                                </div>

                                {/* DEADLINE */}
                                <div>
                                    <label className="block mb-2 font-medium">
                                        Deadline
                                    </label>

                                    <input
                                        type="date"
                                        name="deadline"
                                        value={formData.deadline}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
                                    />
                                </div>

                                {/* UPDATE BUTTON */}
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
                                >
                                    <Save size={20} />
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>

                                {/* DELETE BUTTON */}
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
                                >
                                    <Trash2 size={20} />
                                    {deleting ? "Deleting..." : "Delete Project"}
                                </button>

                            </form>

                        </main>
                    </>
                )}

            </div>
        </>
    );
}

export default EditProject;