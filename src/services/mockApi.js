import { initialVehicles } from "../data/vehiclesData";

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

let vehiclesDB = [...initialVehicles];

// Mock API Service
const mockApi = {
  async getVehicles({
    page = 1,
    limit = 10,
    sortBy = "vehicleName",
    sortOrder = "asc",
    status = "all",
    search = "",
  } = {}) {
    await delay(300);

    let filteredVehicles = [...vehiclesDB];

    if (status !== "all") {
      filteredVehicles = filteredVehicles.filter((v) => v.status === status);
    }

    if (search) {
      filteredVehicles = filteredVehicles.filter((v) =>
        v.vehicleName.toLowerCase().includes(search.toLowerCase())
      );
    }

    filteredVehicles.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      if (sortBy === "lastSeen") {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      } else if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    const total = filteredVehicles.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedVehicles = filteredVehicles.slice(start, end);

    return {
      success: true,
      data: paginatedVehicles,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  },

  async getVehicleById(id) {
    await delay(200);

    const vehicle = vehiclesDB.find((v) => v.id === id);

    if (!vehicle) {
      return {
        success: false,
        error: "Vehicle not found",
      };
    }

    return {
      success: true,
      data: vehicle,
    };
  },

  async updateVehicle(id, updates) {
    await delay(400);

    const index = vehiclesDB.findIndex((v) => v.id === id);

    if (index === -1) {
      return {
        success: false,
        error: "Vehicle not found",
      };
    }

    const allowedUpdates = {};
    if (updates.vehicleName) allowedUpdates.vehicleName = updates.vehicleName;
    if (updates.status) allowedUpdates.status = updates.status;

    if (updates.status) {
      allowedUpdates.lastSeen = new Date().toISOString();
    }

    vehiclesDB[index] = {
      ...vehiclesDB[index],
      ...allowedUpdates,
    };

    return {
      success: true,
      data: vehiclesDB[index],
      message: "Vehicle updated successfully",
    };
  },

  // GET all vehicles without pagination
  async getAllVehicles({ status = "all", search = "" } = {}) {
    await delay(200);

    let filteredVehicles = [...vehiclesDB];

    if (status !== "all") {
      filteredVehicles = filteredVehicles.filter((v) => v.status === status);
    }

    if (search) {
      filteredVehicles = filteredVehicles.filter((v) =>
        v.vehicleName.toLowerCase().includes(search.toLowerCase())
      );
    }

    return {
      success: true,
      data: filteredVehicles,
    };
  },

  async resetDatabase() {
    await delay(100);
    vehiclesDB = [...initialVehicles];
    return {
      success: true,
      message: "Database reset successfully",
    };
  },
};

export default mockApi;
