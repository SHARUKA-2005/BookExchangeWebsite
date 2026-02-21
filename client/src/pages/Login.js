import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(135deg, #280905 0%, #740A03 60%, #280905 100%)" }}>
      <div className="w-full max-w-md px-8 py-12 rounded-2xl shadow-2xl border border-red-900" style={{ background: "rgba(40,9,5,0.85)", backdropFilter: "blur(8px)" }}>
        {/* Logo / Brand */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-lg" style={{ background: "linear-gradient(135deg, #C3110C, #E6501B)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-widest uppercase text-white" style={{ fontFamily: "'Georgia', serif", letterSpacing: "0.15em" }}>BookExchange</h1>
          <p className="text-sm mt-1" style={{ color: "#E6501B", fontFamily: "Georgia, serif", letterSpacing: "0.1em" }}>Sign in to your account</p>
        </div>

        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#E6501B" }}>Email</label>
            <input
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg text-white placeholder-red-900 outline-none border focus:border-red-500 transition-colors"
              style={{ background: "rgba(116,10,3,0.25)", borderColor: "#740A03", fontFamily: "Georgia, serif" }}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#E6501B" }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg text-white placeholder-red-900 outline-none border focus:border-red-500 transition-colors"
              style={{ background: "rgba(116,10,3,0.25)", borderColor: "#740A03", fontFamily: "Georgia, serif" }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg font-bold uppercase tracking-widest text-white mt-2 transition-all duration-200 hover:opacity-90 active:scale-95 shadow-lg"
            style={{ background: "linear-gradient(90deg, #C3110C, #E6501B)", fontFamily: "Georgia, serif", letterSpacing: "0.12em" }}
          >
            Login
          </button>
        </form>

        <p className="text-center mt-8 text-sm" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold hover:underline transition-colors" style={{ color: "#E6501B" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;