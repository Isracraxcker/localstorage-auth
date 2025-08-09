// src/components/Auth/Login.jsx
import React, { useState } from "react";
import { loginUser } from "../../utils/auth";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { success, message } = loginUser(form.username, form.password);
    if (success) {
      navigate("/home");
    } else {
      setError(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-indigo-100 via-white to-indigo-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg max-w-sm w-full
               border border-gray-200
               hover:shadow-2xl
               transition-shadow duration-300"
      >
        <h2 className="text-amber-300xl font-extrabold mb-8 text-center text-indigo-700 tracking-wide">
          Iniciar Sesión
        </h2>

        {error && (
          <p className="text-red-600 mb-6 bg-red-100 p-3 rounded-md border border-red-300">
            {error}
          </p>
        )}

        <label
          className="block mb-2 font-semibold text-gray-700"
          htmlFor="username"
        >
          Usuario
        </label>
        <input
          id="username"
          name="username"
          type="text"
          value={form.username}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-6
                 focus:outline-none focus:ring-4 focus:ring-indigo-300
                 placeholder-gray-400 transition"
          placeholder="Ingresa tu usuario"
        />

        <label
          className="block mb-2 font-semibold text-gray-700"
          htmlFor="password"
        >
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-8
                 focus:outline-none focus:ring-4 focus:ring-indigo-300
                 placeholder-gray-400 transition"
          placeholder="Ingresa tu contraseña"
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg
                 font-semibold text-lg
                 hover:bg-indigo-700 active:bg-indigo-800
                 transition-colors duration-200"
        >
          Entrar
        </button>

        <p className="mt-6 text-center text-sm text-gray-600">
          ¿No tienes cuenta?{" "}
          <Link
            to="/signup"
            className="text-indigo-600 font-medium hover:underline"
          >
            Regístrate
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
