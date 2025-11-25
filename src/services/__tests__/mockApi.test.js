import { describe, it, expect, beforeEach } from "vitest";
import mockApi from "../mockApi";

describe("Mock API", () => {
  beforeEach(async () => {
    await mockApi.resetDatabase();
  });

  describe("getVehicles", () => {
    it("should return paginated vehicles with default parameters", async () => {
      const response = await mockApi.getVehicles();

      expect(response.success).toBe(true);
      expect(response.data).toBeDefined();
      expect(Array.isArray(response.data)).toBe(true);
      expect(response.data.length).toBeLessThanOrEqual(10); // Default limit
      expect(response.pagination).toBeDefined();
      expect(response.pagination.page).toBe(1);
    });

    it("should filter vehicles by status", async () => {
      const response = await mockApi.getVehicles({ status: "online" });

      expect(response.success).toBe(true);

      response.data.forEach((vehicle) => {
        expect(vehicle.status).toBe("online");
      });
    });

    it("should search vehicles by name", async () => {
      const searchTerm = "axon";
      const response = await mockApi.getVehicles({ search: searchTerm });

      expect(response.success).toBe(true);

      response.data.forEach((vehicle) => {
        expect(vehicle.vehicleName.toLowerCase()).toContain(
          searchTerm.toLowerCase()
        );
      });
    });

    it("should sort vehicles by vehicleName in ascending order", async () => {
      const response = await mockApi.getVehicles({
        sortBy: "vehicleName",
        sortOrder: "asc",
      });

      expect(response.success).toBe(true);

      for (let i = 0; i < response.data.length - 1; i++) {
        const current = response.data[i].vehicleName.toLowerCase();
        const next = response.data[i + 1].vehicleName.toLowerCase();
        expect(current.localeCompare(next)).toBeLessThanOrEqual(0);
      }
    });

    it("should return correct pagination info", async () => {
      const response = await mockApi.getVehicles({ page: 1, limit: 5 });

      expect(response.pagination.page).toBe(1);
      expect(response.pagination.limit).toBe(5);
      expect(response.pagination.total).toBeGreaterThan(0);
      expect(response.pagination.totalPages).toBeGreaterThan(0);
    });
  });

  describe("getVehicleById", () => {
    it("should return a vehicle by valid ID", async () => {
      const response = await mockApi.getVehicleById("V1001");

      expect(response.success).toBe(true);
      expect(response.data).toBeDefined();
      expect(response.data.id).toBe("V1001");
      expect(response.data.vehicleName).toBeDefined();
    });

    it("should return error for invalid ID", async () => {
      const response = await mockApi.getVehicleById("INVALID_ID");

      expect(response.success).toBe(false);
      expect(response.error).toBeDefined();
      expect(response.error).toBe("Vehicle not found");
    });
  });

  describe("updateVehicle", () => {
    it("should update vehicle name successfully", async () => {
      const newName = "Updated Vehicle Name";
      const response = await mockApi.updateVehicle("V1001", {
        vehicleName: newName,
      });

      expect(response.success).toBe(true);
      expect(response.data.vehicleName).toBe(newName);
      expect(response.message).toBeDefined();
    });

    it("should update vehicle status successfully", async () => {
      const newStatus = "offline";
      const response = await mockApi.updateVehicle("V1001", {
        status: newStatus,
      });

      expect(response.success).toBe(true);
      expect(response.data.status).toBe(newStatus);
      expect(response.data.lastSeen).toBeDefined();
    });

    it("should update both name and status", async () => {
      const updates = {
        vehicleName: "New Name",
        status: "offline",
      };
      const response = await mockApi.updateVehicle("V1001", updates);

      expect(response.success).toBe(true);
      expect(response.data.vehicleName).toBe(updates.vehicleName);
      expect(response.data.status).toBe(updates.status);
    });

    it("should return error for invalid vehicle ID", async () => {
      const response = await mockApi.updateVehicle("INVALID_ID", {
        vehicleName: "Test",
      });

      expect(response.success).toBe(false);
      expect(response.error).toBe("Vehicle not found");
    });
  });

  describe("getAllVehicles", () => {
    it("should return all vehicles without pagination", async () => {
      const response = await mockApi.getAllVehicles();

      expect(response.success).toBe(true);
      expect(Array.isArray(response.data)).toBe(true);
      expect(response.data.length).toBeGreaterThan(0);
      expect(response.data.length).toBeGreaterThanOrEqual(10);
    });

    it("should filter all vehicles by status", async () => {
      const response = await mockApi.getAllVehicles({ status: "offline" });

      expect(response.success).toBe(true);
      response.data.forEach((vehicle) => {
        expect(vehicle.status).toBe("offline");
      });
    });
  });
});
