import React from "react";

const StatusBadge = ({ status }) => {
  const isOnline = status === "online";

  return (
    <span
      className={`
        ${isOnline ? "status-online" : "status-offline"}
        animate-fade-in
      `}
    >
      <span
        className={`
          w-2 h-2 rounded-full
          ${isOnline ? "bg-green-500 animate-pulse-slow" : "bg-red-500"}
        `}
      />
      <span className="capitalize">{status}</span>
    </span>
  );
};

export default StatusBadge;
