import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
    Search,
    User,
    Mail,
    Code2,
    ArrowLeft,
    ExternalLink
} from "lucide-react";

import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function FindTeammates() {

    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [skill, setSkill] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    // SEARCH USERS BY SKILL
    const handleSearch = async (e) => {
        e.preventDefault();

        if (!skill.trim()) {
            alert("Please enter a skill to search.");
            return;
        }

        try {
            setLoading(true);
            setSearched(true);

            const response = await API.get(
                `/users/skills/${encodeURIComponent(skill.trim())}`
            );

            const currentUserId = user?._id || user?.id;

            const filteredUsers = response.data.users.filter(
                (person) => person._id !== currentUserId
            );

            setUsers(filteredUsers);

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to Search Teammates"
            );

            setUsers([]);

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white px-4 py-8">

                <div className="max-w-6xl mx-auto">

                    {/* HEADER */}
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-2 text-slate-400 hover:text-blue-400 mb-6"
                    >
                        <ArrowLeft size={18} />
                        Back to Dashboard
                    </button>

                    <div className="mb-10">
                        <h1 className="text-3xl font-bold text-blue-400">
                            Find Teammates
                        </h1>

                        <p className="text-slate-400 mt-2">
                            Discover talented students and find the right
                            collaborators for your projects.
                        </p>
                    </div>

                    {/* SEARCH SECTION */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-10">

                        <h2 className="text-xl font-semibold mb-4">
                            Search by Skills
                        </h2>

                        <form
                            onSubmit={handleSearch}
                            className="flex flex-col sm:flex-row gap-3"
                        >
                            <div className="relative flex-1">

                                <Search
                                    size={20}
                                    className="absolute left-4 top-3.5 text-slate-400"
                                />

                                <input
                                    type="text"
                                    value={skill}
                                    onChange={(e) => setSkill(e.target.value)}
                                    placeholder="Search Java, React, Python, MongoDB..."
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-12 pr-4 outline-none focus:border-blue-500"
                                />

                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-7 py-3 rounded-lg font-semibold"
                            >
                                {loading ? "Searching..." : "Search"}
                            </button>

                        </form>

                        <div className="flex flex-wrap gap-2 mt-4">

                            <span className="text-sm text-slate-400">
                                Popular skills:
                            </span>

                            {["Java", "React", "Python", "MongoDB", "Node.js"].map(
                                (item) => (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => setSkill(item)}
                                        className="text-sm text-blue-400 hover:text-blue-300"
                                    >
                                        {item}
                                    </button>
                                )
                            )}

                        </div>

                    </div>

                    {/* SEARCH RESULTS */}
                    <div>

                        {loading && (
                            <p className="text-center text-slate-400 py-10">
                                Searching for teammates...
                            </p>
                        )}

                        {!loading && searched && users.length === 0 && (
                            <div className="text-center bg-slate-900 border border-slate-800 rounded-xl p-10">

                                <User
                                    size={45}
                                    className="mx-auto text-slate-500 mb-4"
                                />

                                <h3 className="text-xl font-semibold">
                                    No Teammates Found
                                </h3>

                                <p className="text-slate-400 mt-2">
                                    No other users were found with the skill "{skill}".
                                    Try searching for another skill.
                                </p>

                            </div>
                        )}

                        {!loading && users.length > 0 && (
                            <>
                                <h2 className="text-xl font-semibold mb-5">
                                    Search Results ({users.length})
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                                    {users.map((person) => (

                                        <div
                                            key={person._id}
                                            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition"
                                        >

                                            {/* USER DETAILS */}
                                            <div className="flex items-center gap-4 mb-5">

                                                {person.profileImage ? (
                                                    <img
                                                        src={person.profileImage}
                                                        alt={person.name}
                                                        className="w-16 h-16 rounded-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-16 h-16 rounded-full bg-blue-900 flex items-center justify-center">
                                                        <User size={30} className="text-blue-300" />
                                                    </div>
                                                )}

                                                <div className="min-w-0">
                                                    <h3 className="text-lg font-semibold truncate">
                                                        {person.name}
                                                    </h3>

                                                    <p className="text-sm text-slate-400">
                                                        {person.role || "Student"}
                                                    </p>
                                                </div>

                                            </div>

                                            {/* BIO */}
                                            <p className="text-sm text-slate-400 mb-5 min-h-10">
                                                {person.bio || "No bio available."}
                                            </p>

                                            {/* SKILLS */}
                                            <div className="mb-5">

                                                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                                                    <Code2 size={17} className="text-blue-400" />
                                                    Skills
                                                </h4>

                                                <div className="flex flex-wrap gap-2">

                                                    {(person.skills || []).map(
                                                        (item, index) => (
                                                            <span
                                                                key={index}
                                                                className="bg-blue-950 text-blue-300 text-xs px-3 py-1.5 rounded-full"
                                                            >
                                                                {item}
                                                            </span>
                                                        )
                                                    )}

                                                </div>

                                            </div>

                                            {/* EMAIL */}
                                            <div className="flex items-center gap-2 text-sm text-slate-400 mb-4 break-all">
                                                <Mail size={16} className="shrink-0" />
                                                {person.email}
                                            </div>

                                            {/* SOCIAL LINKS */}
                                            <div className="flex flex-wrap gap-4 border-t border-slate-800 pt-4">

                                                {person.github && (
                                                    <a
                                                        href={person.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300"
                                                    >
                                                        GitHub
                                                        <ExternalLink size={13} />
                                                    </a>
                                                )}

                                                {person.linkedin && (
                                                    <a
                                                        href={person.linkedin}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300"
                                                    >
                                                        LinkedIn
                                                        <ExternalLink size={13} />
                                                    </a>
                                                )}

                                            </div>

                                        </div>

                                    ))}

                                </div>
                            </>
                        )}

                    </div>

                </div>

            </div>
        </>
    );
}

export default FindTeammates;