import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">

            <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl shadow-xl">

                <h1 className="text-3xl font-bold text-white text-center mb-2">
                    Collab Connect
                </h1>

                <p className="text-slate-400 text-center mb-8">
                    Welcome back! Login to your account.
                </p>

                {error && (
                    <p className="text-red-400 text-center mb-4">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <label className="text-slate-300 block mb-2">
                        Email
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 mb-5 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"
                        required
                    />

                    <label className="text-slate-300 block mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 mb-6 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition"
                    >
                        Login
                    </button>

                </form>

                <p className="text-slate-400 text-center mt-6">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-400 hover:underline"
                    >
                        Register
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;