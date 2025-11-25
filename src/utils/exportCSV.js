import { formatDateForCSV } from "./dateFormatter";

const convertToCSV = (data) => {
  if (!data || data.length === 0) {
    return "";
  }

  const headers = [
    "ID",
    "Vehicle Name",
    "Model",
    "Status",
    "Last Seen",
    "Location",
    "Speed (km/h)",
    "Battery (%)",
    "Fuel (%)",
    "Temperature (°C)",
  ];

  const rows = data.map((vehicle) => [
    vehicle.id,
    vehicle.vehicleName,
    vehicle.model,
    vehicle.status,
    formatDateForCSV(vehicle.lastSeen),
    vehicle.location,
    vehicle.telemetry.speed,
    vehicle.telemetry.battery,
    vehicle.telemetry.fuel || "N/A",
    vehicle.telemetry.temperature || "N/A",
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) =>
      row
        .map((cell) => {
          const cellStr = String(cell);
          if (
            cellStr.includes(",") ||
            cellStr.includes('"') ||
            cellStr.includes("\n")
          ) {
            return `"${cellStr.replace(/"/g, '""')}"`;
          }
          return cellStr;
        })
        .join(",")
    ),
  ].join("\n");

  return csvContent;
};

//  Download CSV file

export const exportToCSV = (data, filename = "vehicles-export.csv") => {
  const csvContent = convertToCSV(data);

  if (!csvContent) {
    alert("No data to export!");
    return;
  }

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

export const generateFilename = (prefix = "vehicles") => {
  const now = new Date();
  const timestamp = now.toISOString().split("T")[0];
  return `${prefix}-${timestamp}.csv`;
};
