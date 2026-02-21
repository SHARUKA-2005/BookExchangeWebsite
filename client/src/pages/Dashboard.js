import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <Link to="/add-book">Add Book</Link>
      <Link to="/my-books">My Books</Link>
      <Link to="/all-books">All Books</Link>
      <Link to="/my-requests">My Requests</Link>
      <Link to="/incoming-requests">Incoming Requests</Link>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;

