import { useEffect, useState } from "react";
import API from "../services/api";

const IncomingRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const { data } = await API.get("/exchanges/incoming");
    setRequests(data);
  };

  const updateStatus = async (id, status) => {
    await API.put(`/exchanges/${id}`, { status });
    fetchRequests();
  };

  return (
    <div className="container">
      <h2>Incoming Requests</h2>
      {requests.map(req => (
        <div key={req._id} className="card">
          <p>Book: {req.book.title}</p>
          <p>Requested By: {req.requester.name}</p>
          <p>Status: {req.status}</p>

          {req.status === "pending" && (
            <>
              <button onClick={() => updateStatus(req._id, "accepted")}>
                Accept
              </button>
              <button onClick={() => updateStatus(req._id, "rejected")}>
                Reject
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default IncomingRequests;
