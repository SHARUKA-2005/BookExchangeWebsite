import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddBook from "./pages/AddBook";
import MyBooks from "./pages/MyBooks";
import AllBooks from "./pages/AllBooks";
import MyRequests from "./pages/MyRequests";
import IncomingRequests from "./pages/IncomingRequests";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/add-book" element={<PrivateRoute><AddBook /></PrivateRoute>} />
        <Route path="/my-books" element={<PrivateRoute><MyBooks /></PrivateRoute>} />
        <Route path="/my-requests" element={<PrivateRoute><MyRequests /></PrivateRoute>} />
        <Route path="/incoming-requests" element={<PrivateRoute><IncomingRequests /></PrivateRoute>} />

        <Route path="/all-books" element={<AllBooks />} />
      </Routes>
    </Router>
  );
}

export default App;
