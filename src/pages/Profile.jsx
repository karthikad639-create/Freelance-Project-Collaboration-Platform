import { useState, useEffect, useContext } from "react";
import {
    User,
    Mail,
    Phone,
    Code2,
    BriefcaseBusiness,
    Pencil,
    Save,
    X,
    Plus,
    Trash2,
    ArrowLeft
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function Profile() {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [newSkill, setNewSkill] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        bio: "",
        skills: [],
        github: "",
        linkedin: "",
        profileImage: ""
    });

    // GET PROFILE
    const fetchProfile = async () => {
        try {
            const response = await API.get("/users/profile");
            const data = response.data.user;

            setProfile(data);

            setFormData({
                name: data.name || "",
                phone: data.phone || "",
                bio: data.bio || "",
                skills: data.skills || [],
                github: data.github || "",
                linkedin: data.linkedin || "",
                profileImage: data.profileImage || ""
            });

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to Load Profile"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    // HANDLE INPUT
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // ADD SKILL
    const addSkill = () => {
        const skill = newSkill.trim();

        if (!skill) return;

        const exists = formData.skills.some(
            (item) => item.toLowerCase() === skill.toLowerCase()
        );

        if (exists) {
            alert("Skill Already Exists");
            return;
        }

        setFormData({
            ...formData,
            skills: [...formData.skills, skill]
        });

        setNewSkill("");
    };

    // REMOVE SKILL
    const removeSkill = (skillToRemove) => {
        setFormData({
            ...formData,
            skills: formData.skills.filter(
                (skill) => skill !== skillToRemove
            )
        });
    };

    // UPDATE PROFILE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            const response = await API.put(
                "/users/profile",
                formData
            );

            setProfile(response.data.user);
            setEditing(false);

            alert("Profile Updated Successfully!");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to Update Profile"
            );
        } finally {
            setSaving(false);
        }
    };

    // CANCEL EDIT
    const handleCancel = () => {
        setFormData({
            name: profile.name || "",
            phone: profile.phone || "",
            bio: profile.bio || "",
            skills: profile.skills || [],
            github: profile.github || "",
            linkedin: profile.linkedin || "",
            profileImage: profile.profileImage || ""
        });

        setNewSkill("");
        setEditing(false);
    };

    // LOADING
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />

                <div className="flex items-center justify-center py-20">
                    <p className="text-lg font-semibold">
                        Loading Profile...
                    </p>
                </div>
            </div>
        );
    }

    // PROFILE NOT AVAILABLE
    if (!profile) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />

                <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
                    <p>Unable to load profile.</p>

                    <button
                        onClick={() => {
                            setLoading(true);
                            fetchProfile();
                        }}
                        className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">

            {/* NAVBAR */}
            <Navbar />

            <div className="px-4 py-8">
                <div className="max-w-4xl mx-auto">

                    {/* HEADER */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <button
                                onClick={() => navigate("/dashboard")}
                                className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 mb-3"
                            >
                                <ArrowLeft size={18} />
                                Back to Dashboard
                            </button>

                            <h1 className="text-3xl font-bold text-gray-800">
                                My Profile
                            </h1>

                            <p className="text-gray-500 mt-1">
                                Manage your personal information
                            </p>
                        </div>

                        {!editing && (
                            <button
                                onClick={() => setEditing(true)}
                                className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700"
                            >
                                <Pencil size={18} />
                                Edit Profile
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="bg-white rounded-2xl shadow-sm border p-8">

                            {/* PROFILE DETAILS */}
                            <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">

                                {profile.profileImage ? (
                                    <img
                                        src={profile.profileImage}
                                        alt="Profile"
                                        className="w-28 h-28 rounded-full object-cover border-4 border-indigo-100"
                                    />
                                ) : (
                                    <div className="w-28 h-28 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                                        <User size={48} />
                                    </div>
                                )}

                                <div className="text-center sm:text-left">
                                    <h2 className="text-2xl font-bold text-gray-800">
                                        {profile.name}
                                    </h2>

                                    <p className="text-gray-500">
                                        {profile.role}
                                    </p>

                                    <p className="text-sm text-gray-400 mt-1">
                                        Member since{" "}
                                        {new Date(profile.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            {/* PERSONAL INFORMATION */}
                            <h3 className="text-lg font-semibold text-gray-800 mb-5 border-b pb-3">
                                Personal Information
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {/* NAME */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Full Name
                                    </label>

                                    <div className="relative">
                                        <User className="absolute left-3 top-3 text-gray-400" size={18} />

                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            required
                                            minLength={3}
                                            maxLength={50}
                                            className="w-full border rounded-lg pl-10 pr-3 py-3 disabled:bg-gray-50"
                                        />
                                    </div>
                                </div>

                                {/* EMAIL */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Email Address
                                    </label>

                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 text-gray-400" size={18} />

                                        <input
                                            type="email"
                                            value={profile.email}
                                            disabled
                                            className="w-full border rounded-lg pl-10 pr-3 py-3 bg-gray-50"
                                        />
                                    </div>
                                </div>

                                {/* PHONE */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Phone Number
                                    </label>

                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3 text-gray-400" size={18} />

                                        <input
                                            type="text"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            className="w-full border rounded-lg pl-10 pr-3 py-3 disabled:bg-gray-50"
                                        />
                                    </div>
                                </div>

                                {/* PROFILE IMAGE */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Profile Image URL
                                    </label>

                                    <input
                                        type="url"
                                        name="profileImage"
                                        value={formData.profileImage}
                                        onChange={handleChange}
                                        disabled={!editing}
                                        className="w-full border rounded-lg px-3 py-3 disabled:bg-gray-50"
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                            </div>

                            {/* BIO */}
                            <div className="mt-6">
                                <label className="block text-sm font-medium mb-2">
                                    About Me
                                </label>

                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    disabled={!editing}
                                    maxLength={300}
                                    rows="4"
                                    placeholder="Tell others about yourself..."
                                    className="w-full border rounded-lg px-4 py-3 disabled:bg-gray-50 resize-none"
                                />

                                <p className="text-xs text-gray-400 text-right mt-1">
                                    {formData.bio.length}/300 characters
                                </p>
                            </div>

                            {/* SKILLS */}
                            <div className="mt-8">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-3">
                                    My Skills
                                </h3>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {formData.skills.map((skill, index) => (
                                        <span
                                            key={index}
                                            className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm"
                                        >
                                            {skill}

                                            {editing && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeSkill(skill)}
                                                    className="text-red-500 hover:text-red-700"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            )}
                                        </span>
                                    ))}

                                    {formData.skills.length === 0 && (
                                        <p className="text-gray-400 text-sm">
                                            No skills added yet.
                                        </p>
                                    )}
                                </div>

                                {editing && (
                                    <div className="flex gap-2 max-w-md">
                                        <input
                                            type="text"
                                            value={newSkill}
                                            onChange={(e) => setNewSkill(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    e.preventDefault();
                                                    addSkill();
                                                }
                                            }}
                                            placeholder="Enter a skill"
                                            className="flex-1 border rounded-lg px-4 py-2"
                                        />

                                        <button
                                            type="button"
                                            onClick={addSkill}
                                            className="bg-indigo-600 text-white px-4 rounded-lg"
                                        >
                                            <Plus size={20} />
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* SOCIAL PROFILES */}
                            <div className="mt-8">
                                <h3 className="text-lg font-semibold text-gray-800 mb-5 border-b pb-3">
                                    Social Profiles
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            GitHub Profile
                                        </label>

                                        <div className="relative">
                                            <Code2 className="absolute left-3 top-3 text-gray-400" size={18} />

                                            <input
                                                type="url"
                                                name="github"
                                                value={formData.github}
                                                onChange={handleChange}
                                                disabled={!editing}
                                                placeholder="https://github.com/username"
                                                className="w-full border rounded-lg pl-10 pr-3 py-3 disabled:bg-gray-50"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            LinkedIn Profile
                                        </label>

                                        <div className="relative">
                                            <BriefcaseBusiness className="absolute left-3 top-3 text-gray-400" size={18} />

                                            <input
                                                type="url"
                                                name="linkedin"
                                                value={formData.linkedin}
                                                onChange={handleChange}
                                                disabled={!editing}
                                                placeholder="https://linkedin.com/in/username"
                                                className="w-full border rounded-lg pl-10 pr-3 py-3 disabled:bg-gray-50"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ACTION BUTTONS */}
                            {editing && (
                                <div className="flex justify-end gap-3 mt-10 border-t pt-6">

                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className="flex items-center gap-2 border px-5 py-3 rounded-lg hover:bg-gray-50"
                                    >
                                        <X size={18} />
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                                    >
                                        <Save size={18} />
                                        {saving ? "Saving..." : "Save Changes"}
                                    </button>
                                </div>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Profile;