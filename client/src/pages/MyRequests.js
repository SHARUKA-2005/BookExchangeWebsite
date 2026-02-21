import { useEffect, useState } from "react";
import API from "../services/api";

const MyRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const { data } = await API.get("/exchanges/my");
    setRequests(data);
  };

  return (
    <div className="container">
      <h2>My Sent Requests</h2>
      {requests.map(req => (
        <div key={req._id} className="card">
          <p>Book: {req.book.title}</p>
          <p>Status: {req.status}</p>
        </div>
      ))}
    </div>
  );
};

export default MyRequests;
