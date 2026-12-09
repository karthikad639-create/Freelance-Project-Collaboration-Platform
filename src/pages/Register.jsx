import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError("");
            await API.post("/auth/register", formData);

            setSuccess("Registration successful!");

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message || "Registration failed"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-8">

            <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl shadow-xl">

                <h1 className="text-3xl font-bold text-white text-center mb-2">
                    Join Collab Connect
                </h1>

                <p className="text-slate-400 text-center mb-8">
                    Create your student account.
                </p>

                {error && (
                    <p className="text-red-400 text-center mb-4">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="text-green-400 text-center mb-4">
                        {success}
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <label className="text-slate-300 block mb-2">
                        Full Name
                    </label>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"
                        required
                    />

                    <label className="text-slate-300 block mb-2">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"
                        required
                    />

                    <label className="text-slate-300 block mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"
                        required
                        minLength={6}
                    />

                    <label className="text-slate-300 block mb-2">
                        Phone
                    </label>

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-3 mb-6 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition"
                    >
                        Create Account
                    </button>

                </form>

                <p className="text-slate-400 text-center mt-6">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-blue-400 hover:underline"
                    >
                        Login
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Register;