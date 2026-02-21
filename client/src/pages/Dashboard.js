import { Link, useNavigate } from "react-router-dom";

const navItems = [
  {
    to: "/add-book",
    label: "Add Book",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    ),
    desc: "List a new book for exchange",
  },
  {
    to: "/my-books",
    label: "My Books",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    desc: "View your listed books",
  },
  {
    to: "/all-books",
    label: "All Books",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
    desc: "Browse all available books",
  },
  {
    to: "/my-requests",
    label: "My Requests",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    desc: "Track your sent requests",
  },
  {
    to: "/incoming-requests",
    label: "Incoming Requests",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    desc: "Respond to exchange requests",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen" style={{ background: "#280905" }}>
      {/* Top bar */}
      <header className="flex items-center justify-between px-8 py-5 border-b" style={{ borderColor: "#740A03", background: "rgba(40,9,5,0.95)" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #C3110C, #E6501B)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span className="text-xl font-bold text-white uppercase tracking-widest" style={{ fontFamily: "Georgia, serif" }}>BookExchange</span>
        </div>
        <button
          onClick={logout}
          className="px-5 py-2 rounded-lg text-sm font-semibold uppercase tracking-widest border transition-all hover:opacity-80"
          style={{ borderColor: "#C3110C", color: "#E6501B", fontFamily: "Georgia, serif" }}
        >
          Logout
        </button>
      </header>

      {/* Welcome */}
      <div className="px-8 pt-12 pb-6">
        <h2 className="text-4xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>Dashboard</h2>
        <p className="mt-1 text-sm" style={{ color: "#E6501B", fontFamily: "Georgia, serif" }}>Welcome back — what would you like to do?</p>
        <div className="mt-4 h-px w-24" style={{ background: "linear-gradient(90deg, #E6501B, transparent)" }} />
      </div>

      {/* Nav Cards */}
      <div className="px-8 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
        {navItems.map(({ to, label, icon, desc }) => (
          <Link
            key={to}
            to={to}
            className="group flex items-start gap-4 p-6 rounded-xl border transition-all duration-200 hover:border-red-500 hover:shadow-lg"
            style={{ background: "rgba(116,10,3,0.15)", borderColor: "#740A03" }}
          >
            <div className="flex-shrink-0 w-11 h-11 rounded-lg flex items-center justify-center transition-all group-hover:scale-110" style={{ background: "linear-gradient(135deg, #C3110C, #E6501B)", color: "white" }}>
              {icon}
            </div>
            <div>
              <p className="font-bold text-white text-base" style={{ fontFamily: "Georgia, serif" }}>{label}</p>
              <p className="text-xs mt-1" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;