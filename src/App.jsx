import React, { useState } from "react";
import useVehicles from "./hooks/useVehicles";
import VehicleFilters from "./components/VehicleFilters";
import VehicleTable from "./components/VehicleTable";
import VehicleDetails from "./components/VehicleDetails";
import EditVehicleModal from "./components/EditVehicleModal";
import ExportButton from "./components/ExportButton";
import Pagination from "./components/Pagination";
import LoadingSkeleton from "./components/LoadingSkeleton";

function App() {
  const {
    vehicles,
    selectedVehicle,
    loading,
    error,
    pagination,
    filters,
    fetchVehicleDetails,
    updateVehicle,
    updateSearch,
    updateStatusFilter,
    updateSort,
    exportVehicles,
    clearSelectedVehicle,
    nextPage,
    prevPage,
    goToPage,
    currentPage,
  } = useVehicles();

  const [showEditModal, setShowEditModal] = useState(false);

  // Handle view details
  const handleViewDetails = async (vehicleId) => {
    await fetchVehicleDetails(vehicleId);
  };

  // Handle close details panel
  const handleCloseDetails = () => {
    clearSelectedVehicle();
    setShowEditModal(false);
  };

  // Handle open edit modal
  const handleOpenEdit = () => {
    setShowEditModal(true);
  };

  // Handle close edit modal
  const handleCloseEdit = () => {
    setShowEditModal(false);
  };

  // Handle save vehicle changes
  const handleSaveVehicle = async (vehicleId, updates) => {
    const result = await updateVehicle(vehicleId, updates);
    return result;
  };

  // Handle export
  const handleExport = async () => {
    try {
      const data = await exportVehicles();
      return data;
    } catch (error) {
      console.error("Export failed:", error);
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                <svg
                  className="w-7 h-7 text-white"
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
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Fleet Management
                </h1>
                <p className="text-sm text-gray-600 mt-0.5">
                  Monitor and manage your vehicle fleet
                </p>
              </div>
            </div>

            <ExportButton onExport={handleExport} filters={filters} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <VehicleFilters
          filters={filters}
          onSearchChange={updateSearch}
          onStatusChange={updateStatusFilter}
          onSortChange={updateSort}
          totalVehicles={pagination.total}
        />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg mb-6 animate-fade-in">
            <div className="flex items-start gap-3">
              <svg
                className="w-6 h-6 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h3 className="font-semibold mb-1">Error</h3>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <LoadingSkeleton rows={5} />
        ) : (
          <VehicleTable vehicles={vehicles} onViewDetails={handleViewDetails} />
        )}

        {!loading && vehicles.length > 0 && (
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={pagination.totalPages}
              hasNext={pagination.hasNext}
              hasPrev={pagination.hasPrev}
              onNext={nextPage}
              onPrev={prevPage}
              onGoToPage={goToPage}
              total={pagination.total}
            />
          </div>
        )}

        {!loading &&
          vehicles.length === 0 &&
          (filters.search || filters.status !== "all") && (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center animate-fade-in mt-6">
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-gray-400"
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
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    No vehicles found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your filters or search query
                  </p>
                </div>
              </div>
            </div>
          )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-sm text-gray-600 text-center">
            @ 2025 Fleet Management System. Built with React.
          </p>
        </div>
      </footer>

      {/* Vehicle Details Panel */}
      {selectedVehicle && !showEditModal && (
        <VehicleDetails
          vehicle={selectedVehicle}
          onClose={handleCloseDetails}
          onEdit={handleOpenEdit}
        />
      )}

      {/* Edit Vehicle Modal */}
      {showEditModal && selectedVehicle && (
        <EditVehicleModal
          vehicle={selectedVehicle}
          onClose={handleCloseEdit}
          onSave={handleSaveVehicle}
        />
      )}
    </div>
  );
}

export default App;
