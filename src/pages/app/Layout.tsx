import {
  Outlet,
  Navigate,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  LayoutDashboard,
  Droplet,
  LogOut,
  Waves,
  Users,
  MapPin,
  Shield,
  Bell,
  Check,
  ChevronLeft,
  Key,
  Menu,
} from "lucide-react";
import { useAuthStore } from "../../store/useAuthStore";
import { authService } from "../../services/authService";
import { useEffect, useState, useRef } from "react";
import { echoService } from "../../services/echoService";
import { alertService, type Alert } from "../../services/alertService";

export default function Layout() {
  const { user, isAuthenticated, logout, hasPermission, hasRole, token } =
    useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [connState, setConnState] = useState<string>("connected");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = alerts.filter((a) => !a.is_read).length;

  useEffect(() => {
    if (!token || !user) return;

    // Initialize the WebSocket connection globally so it connects regardless of entry page
    const echo = echoService.getEcho(token);

    // Fetch initial alerts
    alertService.getAlerts().then((res) => setAlerts(res.data || []));

    // Listen for new alerts
    if (echo) {
      echo.private(`alerts.${user.id}`).listen("NewAlertEvent", (e: any) => {
        setAlerts((prev) => [e.alert, ...prev]);
      });
    }

    const unsubscribe = echoService.onConnectionStateChange((state) => {
      setConnState(state);
    });

    // Click outside to close dropdown
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      unsubscribe();
      document.removeEventListener("mousedown", handleClickOutside);
      if (echo) echo.leave(`alerts.${user.id}`);
    };
  }, [token, user]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleMarkAsRead = async (id: number) => {
    await alertService.markAsRead(id);
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, is_read: true } : a)),
    );
  };

  const handleMarkAllAsRead = async () => {
    await alertService.markAllAsRead();
    setAlerts((prev) => prev.map((a) => ({ ...a, is_read: true })));
  };

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = async () => {
    try {
      await authService.logout();
    } finally {
      logout();
      navigate("/login");
    }
  };

  const navLinks = [
    { name: "Dashboard", path: "/app", icon: LayoutDashboard, show: true },
    {
      name: "Lokasi Lab",
      path: "/app/labs",
      icon: MapPin,
      show: hasPermission("lab.view"),
    },
    {
      name: "Kolam",
      path: "/app/pools",
      icon: Droplet,
      show: hasPermission("pool.view"),
    },
    {
      name: "Pengguna",
      path: "/app/users",
      icon: Users,
      show: hasRole("admin"),
    },
    { name: "Peran", path: "/app/roles", icon: Shield, show: hasRole("admin") },
    {
      name: "Akses Data",
      path: "/app/api-keys",
      icon: Key,
      show: hasPermission("api.manage"),
    },
  ].filter((link) => link.show);

  // Get the current page title from navLinks
  const currentPage = navLinks.find((link) => link.path === location.pathname);
  const pageTitle = currentPage?.name || "AquaFish";

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div
        className={`flex items-center gap-3 h-16 border-b border-slate-100 ${isSidebarCollapsed ? "justify-center px-4" : "px-6"}`}
      >
        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shrink-0">
          <Waves className="w-5 h-5 text-white" />
        </div>
        {!isSidebarCollapsed && (
          <span className="font-bold text-slate-900 text-base tracking-tight">
            AquaFish
          </span>
        )}
      </div>

      {/* Nav links */}
      <div className="flex-1 py-4 px-4 overflow-y-auto">
        {!isSidebarCollapsed && (
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest px-2 mb-3">
            Navigasi
          </p>
        )}
        <nav className="space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary-50 text-primary-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                } ${isSidebarCollapsed ? "justify-center" : ""}`}
                title={isSidebarCollapsed ? link.name : undefined}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${isActive ? "text-primary-600" : ""}`}
                />
                {!isSidebarCollapsed && <span>{link.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-100 p-4 space-y-2">
        <Link
          to="/app/profile"
          className={`flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors group ${isSidebarCollapsed ? "justify-center" : ""}`}
          title={isSidebarCollapsed ? "Profil" : undefined}
        >
          {user?.avatar ? (
            <img
              src={`${import.meta.env.VITE_API_URL?.replace("/api/v1", "")}/storage/${user.avatar}`}
              alt="Avatar"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-slate-200 shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-sm font-bold shrink-0">
              {user?.name?.charAt(0)}
            </div>
          )}
          {!isSidebarCollapsed && (
            <div className="overflow-hidden min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-slate-400 capitalize">
                {user?.roles?.[0] || "User"}
              </p>
            </div>
          )}
        </Link>

        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 text-sm font-medium rounded-lg transition-colors ${isSidebarCollapsed ? "justify-center" : ""}`}
          title={isSidebarCollapsed ? "Keluar" : undefined}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!isSidebarCollapsed && <span>Keluar</span>}
        </button>
      </div>
    </>
  );

  return (
    <div className="h-screen bg-slate-50 flex overflow-hidden">
      {/* Desktop sidebar */}
      <aside
        className={`hidden md:flex flex-col bg-white border-r border-slate-200/80 transition-all duration-200 relative ${isSidebarCollapsed ? "w-20" : "w-64"}`}
      >
        <SidebarContent />

        {/* Collapse toggle */}
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="absolute -right-3 top-5 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 shadow-sm transition-colors z-10"
        >
          <ChevronLeft
            className={`w-3 h-3 transition-transform duration-200 ${isSidebarCollapsed ? "rotate-180" : ""}`}
          />
        </button>
      </aside>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-white flex flex-col shadow-xl z-50">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top bar */}
        <header className="h-14 bg-white border-b border-slate-200/80 flex items-center justify-between px-4 md:px-6 shrink-0 z-20">
          <div className="flex items-center gap-3">
            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1.5 -ml-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb-style page title */}
            <div className="flex items-center gap-1.5 text-sm">
              <span className="text-slate-400 hidden sm:inline">AquaFish</span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="font-semibold text-slate-900">{pageTitle}</span>
            </div>
          </div>

          {/* Right side: notifications */}
          <div className="flex items-center gap-2">
            {/* Connection indicator */}
            {connState === "connected" && (
              <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Live
              </div>
            )}

            {/* Notifications */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="p-2 rounded-lg hover:bg-slate-50 transition-colors relative"
              >
                <Bell className="w-4 h-4 text-slate-400" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                )}
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl shadow-slate-200/50 overflow-hidden z-50">
                  <div className="p-3 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-semibold text-slate-900 text-sm">
                      Notifikasi
                    </h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={handleMarkAllAsRead}
                        className="text-xs text-primary-600 hover:text-primary-700 flex items-center gap-1 font-medium"
                      >
                        <Check className="w-3 h-3" /> Tandai semua dibaca
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                    {alerts.length === 0 ? (
                      <div className="p-6 text-center text-sm text-slate-400">
                        Tidak ada notifikasi
                      </div>
                    ) : (
                      alerts.map((alert) => (
                        <div
                          key={alert.id}
                          className={`p-3 hover:bg-slate-50 transition-colors ${!alert.is_read ? "bg-red-50/50" : ""}`}
                        >
                          <div className="flex justify-between items-start gap-2 mb-1">
                            <h4
                              className={`text-sm font-medium ${!alert.is_read ? "text-red-700" : "text-slate-700"}`}
                            >
                              {alert.title}
                            </h4>
                            {!alert.is_read && (
                              <button
                                onClick={() => handleMarkAsRead(alert.id)}
                                className="text-slate-300 hover:text-primary-600 shrink-0"
                                title="Tandai dibaca"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mb-1.5 line-clamp-2">
                            {alert.message}
                          </p>
                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                            <span>{alert.pool?.name || "Kolam"}</span>
                            <span>
                              {new Date(alert.created_at).toLocaleTimeString(
                                "id-ID",
                                { hour: "2-digit", minute: "2-digit" },
                              )}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Connection banners */}
        {connState === "connecting" && (
          <div className="bg-amber-50 border-b border-amber-100 px-6 py-2 flex items-center gap-2 text-amber-700 text-xs font-medium shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
            Menghubungkan ke server real-time...
          </div>
        )}

        {(connState === "disconnected" || connState === "unavailable") && (
          <div className="bg-red-50 border-b border-red-100 px-6 py-2 flex items-center gap-2 text-red-600 text-xs font-medium shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
            Koneksi terputus. Data real-time tidak tersedia.
          </div>
        )}

        {/* Page content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-6">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
