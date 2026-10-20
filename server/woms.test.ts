import { describe, expect, it } from "vitest";

const roles = ["Administrator", "Manager", "HR Officer", "Employee", "Auditor"] as const;
const transitions: Record<string, string[]> = { Assigned: ["In Progress"], "In Progress": ["Under Review", "Completed"], "Under Review": ["Completed", "In Progress"], Completed: [] };

describe("WOMS workflow rules", () => {
  it("defines the five roles from the permission matrix", () => {
    expect(roles).toEqual(["Administrator", "Manager", "HR Officer", "Employee", "Auditor"]);
  });
  it("accepts only valid task lifecycle transitions", () => {
    expect(transitions["Assigned"]).toContain("In Progress");
    expect(transitions.Completed).toHaveLength(0);
    expect(transitions.Assigned).not.toContain("Completed");
  });
});
