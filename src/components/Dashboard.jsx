// src/components/Dashboard.jsx
import {
  User,
  Shield,
  Calendar,
  LogOut,
  Home,
  Settings,
  Bell,
  Activity,
  TrendingUp,
  Users,
  FileText,
  BarChart3,
} from "lucide-react";
import React from "react";
import { getCurrentUser, logoutUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ isLoading }) => {
  const stats = [
    {
      label: "Días activo",
      value: "15",
      icon: Activity,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Proyectos",
      value: "8",
      icon: FileText,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Colaboradores",
      value: "12",
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      label: "Progreso",
      value: "85%",
      icon: TrendingUp,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  const recentActivity = [
    { action: "Inicio de sesión", time: "Hace 2 minutos", status: "success" },
    { action: "Perfil actualizado", time: "Hace 1 hora", status: "info" },
    {
      action: "Nuevo proyecto creado",
      time: "Hace 3 horas",
      status: "success",
    },
    { action: "Configuración guardada", time: "Ayer", status: "info" },
  ];

  const user = getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header/Navbar */}
      <header className="bg-white shadow-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo y título */}
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                <Home className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Home</h1>
            </div>

            {/* Usuario y acciones */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 transition duration-200">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition duration-200">
                <Settings className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3">
                {/* Logout Section */}

                <button
                  onClick={handleLogout}
                  disabled={isLoading}
                  className="bg-gradient-to-r from-red-500 to-red-600 text-white py-1 px-1 rounded-xl hover:from-red-600 hover:to-red-700 transition duration-200 font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Cerrando sesión...
                    </div>
                  ) : (
                    <>
                      <LogOut className="w-5 h-5 mr-2" />
                    </>
                  )}
                </button>

                <span className="text-gray-700 font-medium hidden sm:block">
                  {user?.username}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            ¡Hola, {user.username}! 👋
          </h2>
          <p className="text-gray-600">
            Bienvenido de vuelta a tu panel de control personal
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}
                >
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <User className="w-5 h-5 mr-2 text-blue-600" />
                Mi Perfil
              </h3>

              <div className="text-center mb-6">
                <h4 className="text-xl font-semibold text-gray-900 mb-1">
                  {user.name}
                </h4>
                <p className="text-gray-600 text-sm">@{user.username}</p>
              </div>

              <div className="space-y-3">
                {user.fechaRegistro && (
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-600 flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      Miembro desde:
                    </span>
                    <span className="text-sm text-gray-900">
                      {user.fechaRegistro}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-green-600" />
                Actividad Reciente
              </h3>

              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100 transition duration-200"
                  >
                    <div
                      className={`w-3 h-3 rounded-full mr-4 ${
                        activity.status === "success"
                          ? "bg-green-500"
                          : "bg-blue-500"
                      }`}
                    ></div>
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium">
                        {activity.action}
                      </p>
                      <p className="text-gray-500 text-sm">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Progress Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
              Progreso Semanal
            </h3>

            <div className="space-y-4">
              {["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"].map(
                (day, index) => {
                  const progress = Math.floor(Math.random() * 100) + 1;
                  return (
                    <div key={day} className="flex items-center">
                      <span className="w-16 text-sm text-gray-600 font-medium">
                        {day}
                      </span>
                      <div className="flex-1 mx-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-sm text-gray-900 font-semibold w-10">
                        {progress}%
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              Acciones Rápidas
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:from-blue-100 hover:to-blue-200 transition duration-200 group">
                <FileText className="w-8 h-8 text-blue-600 mb-2 group-hover:scale-110 transition duration-200" />
                <p className="text-sm font-medium text-blue-900">
                  Nuevo Proyecto
                </p>
              </button>

              <button className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 hover:from-green-100 hover:to-green-200 transition duration-200 group">
                <Users className="w-8 h-8 text-green-600 mb-2 group-hover:scale-110 transition duration-200" />
                <p className="text-sm font-medium text-green-900">
                  Invitar Usuario
                </p>
              </button>

              <button className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 hover:from-purple-100 hover:to-purple-200 transition duration-200 group">
                <BarChart3 className="w-8 h-8 text-purple-600 mb-2 group-hover:scale-110 transition duration-200" />
                <p className="text-sm font-medium text-purple-900">
                  Ver Reportes
                </p>
              </button>

              <button className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200 hover:from-orange-100 hover:to-orange-200 transition duration-200 group">
                <Settings className="w-8 h-8 text-orange-600 mb-2 group-hover:scale-110 transition duration-200" />
                <p className="text-sm font-medium text-orange-900">
                  Configuración
                </p>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
