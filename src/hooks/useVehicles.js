import { useState, useEffect, useCallback } from "react";
import mockApi from "../services/mockApi";

const useVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false,
  });

  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    sortBy: "vehicleName",
    sortOrder: "asc",
  });

  // Fetch vehicles with current filters and pagination

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await mockApi.getVehicles({
        page: currentPage,
        limit: 10,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
        status: filters.status,
        search: filters.search,
      });

      if (response.success) {
        setVehicles(response.data);
        setPagination(response.pagination);
      } else {
        setError("Failed to fetch vehicles");
      }
    } catch (err) {
      setError("An error occurred while fetching vehicles");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  // single vehicle details
  const fetchVehicleDetails = async (vehicleId) => {
    try {
      const response = await mockApi.getVehicleById(vehicleId);

      if (response.success) {
        setSelectedVehicle(response.data);
      } else {
        setError("Vehicle not found");
      }
    } catch (err) {
      setError("Failed to fetch vehicle details");
      console.error(err);
    }
  };

  // Update vehicle

  const updateVehicle = async (vehicleId, updates) => {
    try {
      const response = await mockApi.updateVehicle(vehicleId, updates);

      if (response.success) {
        await fetchVehicles();

        if (selectedVehicle && selectedVehicle.id === vehicleId) {
          setSelectedVehicle(response.data);
        }

        return { success: true, message: response.message };
      } else {
        return { success: false, error: response.error };
      }
    } catch (err) {
      console.error(err);
      return { success: false, error: "Failed to update vehicle" };
    }
  };

  // Update filters

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  };

  const updateSearch = (searchQuery) => {
    setFilters((prev) => ({ ...prev, search: searchQuery }));
    setCurrentPage(1);
  };

  const updateStatusFilter = (status) => {
    setFilters((prev) => ({ ...prev, status }));
    setCurrentPage(1);
  };

  const updateSort = (sortBy) => {
    setFilters((prev) => {
      const newSortOrder =
        prev.sortBy === sortBy && prev.sortOrder === "asc" ? "desc" : "asc";

      return {
        ...prev,
        sortBy,
        sortOrder: newSortOrder,
      };
    });
  };

  const nextPage = () => {
    if (pagination.hasNext) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (pagination.hasPrev) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setCurrentPage(page);
    }
  };

  // Export all vehicles
  const exportVehicles = async () => {
    try {
      const response = await mockApi.getAllVehicles({
        status: filters.status,
        search: filters.search,
      });

      if (response.success) {
        return response.data;
      } else {
        throw new Error("Failed to fetch vehicles for export");
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const clearSelectedVehicle = () => {
    setSelectedVehicle(null);
  };

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  return {
    vehicles,
    selectedVehicle,
    loading,
    error,
    pagination,
    filters,

    fetchVehicles,
    fetchVehicleDetails,
    updateVehicle,
    updateFilters,
    updateSearch,
    updateStatusFilter,
    updateSort,
    exportVehicles,
    clearSelectedVehicle,

    nextPage,
    prevPage,
    goToPage,
    currentPage,
  };
};

export default useVehicles;
