import { useEffect, useState } from "react";
import API from "../services/api";

const statusStyles = {
  pending: { label: "Pending", color: "#E6501B", bg: "rgba(230,80,27,0.15)", border: "rgba(230,80,27,0.4)" },
  accepted: { label: "Accepted", color: "#4ade80", bg: "rgba(74,222,128,0.1)", border: "rgba(74,222,128,0.3)" },
  rejected: { label: "Rejected", color: "#f87171", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.3)" },
};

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
    <div className="min-h-screen px-6 py-10" style={{ background: "#280905" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>My Sent Requests</h2>
          <p className="text-sm mt-1" style={{ color: "#E6501B", fontFamily: "Georgia, serif" }}>Track the status of your exchange requests</p>
          <div className="mt-4 h-px w-24" style={{ background: "linear-gradient(90deg, #E6501B, transparent)" }} />
        </div>

        <div className="space-y-4">
          {requests.map((req) => {
            const status = statusStyles[req.status] || statusStyles.pending;
            return (
              <div
                key={req._id}
                className="flex items-center justify-between p-5 rounded-xl border"
                style={{ background: "rgba(116,10,3,0.15)", borderColor: "#740A03" }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #C3110C, #E6501B)" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>{req.book.title}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>Exchange Request</p>
                  </div>
                </div>

                <span
                  className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                  style={{ color: status.color, background: status.bg, border: `1px solid ${status.border}`, fontFamily: "Georgia, serif" }}
                >
                  {status.label}
                </span>
              </div>
            );
          })}
        </div>

        {requests.length === 0 && (
          <div className="text-center py-24" style={{ color: "#a05040", fontFamily: "Georgia, serif" }}>
            You haven't sent any requests yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRequests;