import React, { useState } from "react";

const Login = ({ onLogin }) => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.email || !form.password) {
            setError("Please fill in all fields.");
            return;
        }
        if (onLogin) onLogin(form);
    };

    return (
        <div
            style={{
                maxWidth: 400,
                margin: "3rem auto",
                padding: 32,
                border: "none",
                borderRadius: 16,
                boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                background: "#fff",
                fontFamily: "Segoe UI, Arial, sans-serif",
            }}
        >
            <h2 style={{ textAlign: "center", marginBottom: 24, color: "#1976d2", letterSpacing: 1 }}>Login</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 20 }}>
                    <label
                        htmlFor="email"
                        style={{
                            display: "block",
                            marginBottom: 6,
                            fontWeight: 500,
                            color: "#333",
                        }}
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        style={{
                            width: "100%",
                            padding: "10px 12px",
                            border: "1px solid #bdbdbd",
                            borderRadius: 6,
                            fontSize: 16,
                            outline: "none",
                            transition: "border 0.2s",
                        }}
                        required
                        autoComplete="username"
                    />
                </div>
                <div style={{ marginBottom: 20 }}>
                    <label
                        htmlFor="password"
                        style={{
                            display: "block",
                            marginBottom: 6,
                            fontWeight: 500,
                            color: "#333",
                        }}
                    >
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        style={{
                            width: "100%",
                            padding: "10px 12px",
                            border: "1px solid #bdbdbd",
                            borderRadius: 6,
                            fontSize: 16,
                            outline: "none",
                            transition: "border 0.2s",
                        }}
                        required
                        autoComplete="current-password"
                    />
                </div>
                {error && (
                    <div
                        style={{
                            color: "#d32f2f",
                            background: "#ffebee",
                            borderRadius: 4,
                            padding: "8px 12px",
                            marginBottom: 16,
                            fontSize: 15,
                        }}
                    >
                        {error}
                    </div>
                )}
                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "12px 0",
                        background: "linear-gradient(90deg, #1976d2 60%, #42a5f5 100%)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 6,
                        fontWeight: 600,
                        fontSize: 17,
                        letterSpacing: 1,
                        cursor: "pointer",
                        boxShadow: "0 2px 8px rgba(25, 118, 210, 0.08)",
                        transition: "background 0.2s",
                    }}
                >
                    Login
                </button>
            </form>
            <div style={{ marginTop: 18, textAlign: "center", color: "#757575", fontSize: 14 }}>
                Forgot your password? <a href="#" style={{ color: "#1976d2", textDecoration: "none" }}>Reset</a>
            </div>
        </div>
    );
};

export default Login;