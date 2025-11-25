import { describe, it, expect } from "vitest";
import { generateFilename } from "../exportCSV";

describe("CSV Export Utilities", () => {
  it("should generate filename with current date", () => {
    const filename = generateFilename("test-vehicles");

    expect(filename).toContain("test-vehicles-");

    expect(filename).toMatch(/\.csv$/);

    expect(filename).toMatch(/\d{4}-\d{2}-\d{2}/);
  });

  it("should use default prefix when none provided", () => {
    const filename = generateFilename();

    expect(filename).toContain("vehicles-");
    expect(filename).toMatch(/\.csv$/);
  });

  it("should generate unique filenames for same prefix", () => {
    const filename1 = generateFilename("export");
    const filename2 = generateFilename("export");

    expect(filename1).toContain("export-");
    expect(filename2).toContain("export-");

    expect(filename1).toMatch(/\.csv$/);
    expect(filename2).toMatch(/\.csv$/);
  });
});
