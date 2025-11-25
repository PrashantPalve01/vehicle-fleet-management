import React, { useState } from "react";
import { exportToCSV, generateFilename } from "../utils/exportCSV";

const ExportButton = ({ onExport, filters }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);

    try {
      const vehicleData = await onExport();

      if (!vehicleData || vehicleData.length === 0) {
        alert("No vehicles to export!");
        setIsExporting(false);
        return;
      }

      const filename = generateFilename("vehicles-export");

      exportToCSV(vehicleData, filename);

      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to export data. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  const getFilterInfo = () => {
    const parts = [];
    if (filters.status !== "all") {
      parts.push(`${filters.status} vehicles`);
    }
    if (filters.search) {
      parts.push(`matching "${filters.search}"`);
    }
    return parts.length > 0 ? parts.join(" ") : "all vehicles";
  };

  return (
    <div className="relative">
      <button
        onClick={handleExport}
        disabled={isExporting}
        className={`
          px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-200
          flex items-center gap-2 shadow-md
          ${
            isExporting
              ? "bg-gray-400 text-white cursor-not-allowed"
              : showSuccess
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 hover:shadow-lg active:scale-95"
          }
        `}
        title={`Export ${getFilterInfo()} to CSV`}
      >
        {isExporting ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Exporting...</span>
          </>
        ) : showSuccess ? (
          <>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>Exported!</span>
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>Export CSV</span>
          </>
        )}
      </button>

      {showSuccess && (
        <div className="absolute top-full mt-2 right-0 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg animate-slide-up z-10 whitespace-nowrap">
          <div className="flex items-center gap-2">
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
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-sm font-medium">
              CSV file downloaded successfully!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export const ExportButtonWithInfo = ({ onExport, filters, totalVehicles }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-white rounded-lg shadow-sm p-4">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <svg
            className="w-5 h-5 text-primary-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 className="font-semibold text-gray-900">Export Data</h3>
        </div>
        <p className="text-sm text-gray-600">
          Download filtered vehicle data as CSV file
          {totalVehicles > 0 && (
            <span className="font-medium text-gray-900">
              {" "}
              ({totalVehicles} vehicles)
            </span>
          )}
        </p>
      </div>

      <ExportButton onExport={onExport} filters={filters} />
    </div>
  );
};

export default ExportButton;
