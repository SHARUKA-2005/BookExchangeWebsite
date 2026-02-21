import { useEffect, useState } from "react";
import API from "../services/api";

const statusStyles = {
  pending: { label: "Pending", color: "#E6501B", bg: "rgba(230,80,27,0.15)", border: "rgba(230,80,27,0.4)" },
  accepted: { label: "Accepted", color: "#4ade80", bg: "rgba(74,222,128,0.1)", border: "rgba(74,222,128,0.3)" },
  rejected: { label: "Rejected", color: "#f87171", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.3)" },
};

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
    <div className="min-h-screen px-6 py-10" style={{ background: "#280905" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>Incoming Requests</h2>
          <p className="text-sm mt-1" style={{ color: "#E6501B", fontFamily: "Georgia, serif" }}>Manage exchange requests for your books</p>
          <div className="mt-4 h-px w-24" style={{ background: "linear-gradient(90deg, #E6501B, transparent)" }} />
        </div>

        <div className="space-y-5">
          {requests.map((req) => {
            const status = statusStyles[req.status] || statusStyles.pending;
            return (
              <div
                key={req._id}
                className="p-6 rounded-xl border transition-all duration-200 hover:border-red-500"
                style={{ background: "rgba(116,10,3,0.15)", borderColor: "#740A03" }}
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Book Info */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-11 h-11 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #C3110C, #E6501B)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-white text-base" style={{ fontFamily: "Georgia, serif" }}>{req.book.title}</p>
                      <p className="text-xs mt-0.5" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>
                        Requested by <span className="font-semibold" style={{ color: "#E6501B" }}>{req.requester.name}</span>
                      </p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <span
                    className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                    style={{ color: status.color, background: status.bg, border: `1px solid ${status.border}`, fontFamily: "Georgia, serif" }}
                  >
                    {status.label}
                  </span>
                </div>

                {/* Action Buttons */}
                {req.status === "pending" && (
                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => updateStatus(req._id, "accepted")}
                      className="flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest text-white transition-all duration-200 hover:opacity-90 active:scale-95"
                      style={{ background: "linear-gradient(90deg, #C3110C, #E6501B)", fontFamily: "Georgia, serif" }}
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => updateStatus(req._id, "rejected")}
                      className="flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-200 hover:opacity-80 active:scale-95 border"
                      style={{ borderColor: "#740A03", color: "#a05040", fontFamily: "Georgia, serif" }}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {requests.length === 0 && (
          <div className="text-center py-24" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>
            No incoming requests at the moment.
          </div>
        )}
      </div>
    </div>
  );
};

export default IncomingRequests;