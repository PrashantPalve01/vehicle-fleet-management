import React, { useState } from "react";

const VehicleFilters = ({
  filters,
  onSearchChange,
  onStatusChange,
  onSortChange,
  totalVehicles,
}) => {
  const [searchInput, setSearchInput] = useState(filters.search);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);

    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      onSearchChange(value);
    }, 300);
  };

  const handleClearSearch = () => {
    setSearchInput("");
    onSearchChange("");
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6 animate-slide-up">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Vehicles
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={searchInput}
              onChange={handleSearchChange}
              placeholder="Search by vehicle name..."
              className="input-field pl-10 pr-10"
            />
            {searchInput && (
              <button
                onClick={handleClearSearch}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="lg:w-48">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => onStatusChange(e.target.value)}
            className="input-field cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
        </div>

        <div className="lg:w-56">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sort By
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => onSortChange("vehicleName")}
              className={`
                flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200
                flex items-center justify-center gap-2
                ${
                  filters.sortBy === "vehicleName"
                    ? "bg-primary-600 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                }
              `}
            >
              Name
              {filters.sortBy === "vehicleName" && (
                <svg
                  className={`w-4 h-4 transition-transform ${
                    filters.sortOrder === "desc" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 15l7-7 7 7"
                  />
                </svg>
              )}
            </button>

            <button
              onClick={() => onSortChange("lastSeen")}
              className={`
                flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200
                flex items-center justify-center gap-2
                ${
                  filters.sortBy === "lastSeen"
                    ? "bg-primary-600 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                }
              `}
            >
              Recent
              {filters.sortBy === "lastSeen" && (
                <svg
                  className={`w-4 h-4 transition-transform ${
                    filters.sortOrder === "desc" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 15l7-7 7 7"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {(filters.search || filters.status !== "all") && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600 font-medium">
              Active filters:
            </span>

            {filters.search && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm">
                Search: "{filters.search}"
                <button
                  onClick={handleClearSearch}
                  className="hover:text-primary-900"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </span>
            )}

            {filters.status !== "all" && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm">
                Status: {filters.status}
                <button
                  onClick={() => onStatusChange("all")}
                  className="hover:text-primary-900"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </span>
            )}

            <span className="text-sm text-gray-500">
              ({totalVehicles} {totalVehicles === 1 ? "result" : "results"})
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleFilters;
