import { useEffect, useState } from "react";
import {
    FolderKanban,
    CheckCircle,
    Clock,
    ListTodo,
    TrendingUp,
    RefreshCw
} from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function Progress() {
    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState("");
    const [progress, setProgress] = useState(null);

    const [loadingProjects, setLoadingProjects] = useState(true);
    const [loadingProgress, setLoadingProgress] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            setLoadingProjects(true);
            setError("");

            const response = await API.get("/projects");

            const projectData =
                response.data.projects ||
                response.data.data ||
                response.data;

            const projectList = Array.isArray(projectData)
                ? projectData
                : [];

            setProjects(projectList);

            if (projectList.length > 0) {
                setSelectedProject(projectList[0]._id);
                fetchProgress(projectList[0]._id);
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch projects"
            );
        } finally {
            setLoadingProjects(false);
        }
    };

    const fetchProgress = async (projectId) => {
        if (!projectId) return;

        try {
            setLoadingProgress(true);
            setError("");

            const response = await API.get(`/progress/${projectId}`);

            setProgress(
                response.data.progress || response.data
            );
        } catch (err) {
            setProgress(null);

            setError(
                err.response?.data?.message ||
                "Failed to fetch project progress"
            );
        } finally {
            setLoadingProgress(false);
        }
    };

    const handleProjectChange = (e) => {
        const projectId = e.target.value;

        setSelectedProject(projectId);
        setProgress(null);

        fetchProgress(projectId);
    };

    const handleRefresh = () => {
        fetchProgress(selectedProject);
    };

    const totalTasks = progress?.totalTasks || 0;
    const completedTasks = progress?.completedTasks || 0;
    const pendingTasks = progress?.pendingTasks || 0;
    const inProgressTasks = progress?.inProgressTasks || 0;

    // Convert percentage to a number, even if backend returns "33%"
    const rawPercentage = progress?.completionPercentage;

    const percentage = rawPercentage !== undefined &&
        rawPercentage !== null
        ? Number(String(rawPercentage).replace("%", ""))
        : totalTasks > 0
            ? Math.round((completedTasks / totalTasks) * 100)
            : 0;

    const stats = [
        {
            title: "Total Tasks",
            value: totalTasks,
            icon: ListTodo,
            color: "text-blue-400"
        },
        {
            title: "Completed",
            value: completedTasks,
            icon: CheckCircle,
            color: "text-green-400"
        },
        {
            title: "In Progress",
            value: inProgressTasks,
            icon: TrendingUp,
            color: "text-purple-400"
        },
        {
            title: "Pending",
            value: pendingTasks,
            icon: Clock,
            color: "text-yellow-400"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white">

            <Navbar />

            <main className="max-w-6xl mx-auto px-8 py-12">

                <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">
                            Project Progress
                        </h2>

                        <p className="text-slate-400">
                            Track your project's tasks and completion.
                        </p>
                    </div>

                    <button
                        onClick={handleRefresh}
                        disabled={!selectedProject || loadingProgress}
                        className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg disabled:opacity-50"
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-8">

                    <label className="block font-semibold mb-3">
                        Select Project
                    </label>

                    {loadingProjects ? (
                        <p className="text-slate-400">
                            Loading projects...
                        </p>
                    ) : projects.length === 0 ? (
                        <p className="text-slate-400">
                            No projects available.
                        </p>
                    ) : (
                        <select
                            value={selectedProject}
                            onChange={handleProjectChange}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500"
                        >
                            {projects.map((project) => (
                                <option
                                    key={project._id}
                                    value={project._id}
                                >
                                    {project.title}
                                </option>
                            ))}
                        </select>
                    )}
                </div>

                {loadingProgress && (
                    <div className="text-center py-12 text-slate-400">
                        Loading project progress...
                    </div>
                )}

                {!loadingProgress && error && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-5 rounded-xl mb-8">
                        {error}
                    </div>
                )}

                {!loadingProgress && !error && progress && (
                    <>
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-8">

                            <div className="flex items-center gap-3 mb-6">
                                <FolderKanban
                                    size={28}
                                    className="text-blue-400"
                                />

                                <h3 className="text-2xl font-bold">
                                    {projects.find(
                                        (project) =>
                                            project._id === selectedProject
                                    )?.title || "Project Progress"}
                                </h3>
                            </div>

                            <div className="flex justify-between items-center mb-3">
                                <span className="text-slate-400">
                                    Overall Completion
                                </span>

                                <span className="text-3xl font-bold text-green-400">
                                    {percentage}%
                                </span>
                            </div>

                            <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden">
                                <div
                                    className="bg-green-500 h-4 rounded-full transition-all duration-500"
                                    style={{
                                        width: `${Math.min(100, Math.max(0, percentage))}%`
                                    }}
                                />
                            </div>

                            <p className="text-slate-400 text-sm mt-3">
                                {completedTasks} out of {totalTasks} tasks completed.
                            </p>

                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                            {stats.map((stat) => {
                                const Icon = stat.icon;

                                return (
                                    <div
                                        key={stat.title}
                                        className="bg-slate-900 border border-slate-800 rounded-xl p-6"
                                    >
                                        <Icon
                                            size={30}
                                            className={`${stat.color} mb-4`}
                                        />

                                        <p className="text-slate-400 mb-2">
                                            {stat.title}
                                        </p>

                                        <h3 className="text-3xl font-bold">
                                            {stat.value}
                                        </h3>
                                    </div>
                                );
                            })}

                        </div>
                    </>
                )}

                {!loadingProjects &&
                    projects.length > 0 &&
                    !loadingProgress &&
                    !progress &&
                    !error && (
                        <div className="text-center text-slate-400 py-12">
                            Select a project to view its progress.
                        </div>
                    )}

            </main>
        </div>
    );
}

export default Progress;