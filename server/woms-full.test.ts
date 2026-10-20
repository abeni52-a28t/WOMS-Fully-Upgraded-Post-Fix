import { describe, expect, it } from "vitest";
import { activateUser, addEmploymentHistory, authenticate, createLeave, createTask, createUser, dashboard, employmentHistory, findUserByEmail, hydrateFromDatabase, listTasks, searchAll, updateTask } from "./woms-store";

describe("WOMS full workflow rules", () => {
  it("authenticates seeded users and rejects an invalid password", () => {
    expect(authenticate("amina@woms.local", "WomsDemo!24").ok).toBe(true);
    expect(authenticate("amina@woms.local", "wrong-password").ok).toBe(false);
  });

  it("prevents duplicate emails and enforces password length", () => {
    expect(() => createUser({ name: "Duplicate", email: "amina@woms.local", password: "LongEnough!1", role: "Employee", department: "Operations" })).toThrow("already registered");
    expect(() => createUser({ name: "Short", email: "short-test@woms.local", password: "short", role: "Employee", department: "Operations" })).toThrow("at least 8");
  });

  it("calculates leave duration and rejects inverted ranges", () => {
    const user = findUserByEmail("sara@woms.local");
    expect(user).toBeTruthy();
    const item = createLeave(user!, { leaveType: "Personal leave", startDate: "2027-01-10", endDate: "2027-01-12", reason: "Test" });
    expect(item.durationDays).toBe(3);
    expect(() => createLeave(user!, { leaveType: "Personal leave", startDate: "2027-01-12", endDate: "2027-01-10", reason: "Invalid" })).toThrow("before");
  });

  it("limits employee task visibility and enforces status transitions", () => {
    const manager = findUserByEmail("mekdes@woms.local");
    const employee = findUserByEmail("sara@woms.local");
    const task = createTask({ title: "Transition test", assigneeId: employee!.id, dueDate: "2027-02-01" }, manager!);
    expect(listTasks(employee!, {}).data.some(row => row.id === task.id)).toBe(true);
    expect(() => updateTask(task.id, employee!, { status: "Completed" })).toThrow("Invalid transition");
    expect(updateTask(task.id, employee!, { status: "In Progress" }).status).toBe("In Progress");
  });
});

describe("WOMS completion features", () => {
  it("supports an explicit account activation lifecycle", () => {
    const created = createUser({ name: "Activation Test", email: `activation-${Date.now()}@woms.local`, password: "Activation!24", role: "Employee", department: "Operations" });
    expect(created.status).toBe("Inactive");
    expect(created.emailVerified).toBe(false);
    expect(created.activationToken).toBeTruthy();
    const activated = activateUser(created.activationToken!);
    expect(activated.status).toBe("Active");
    expect(activated.emailVerified).toBe(true);
  });
  it("provides scoped global search results", () => {
    const user = findUserByEmail("amina@woms.local");
    const result = searchAll(user!, "procurement");
    expect(result.tasks.length).toBeGreaterThan(0);
    expect(result.documents).toBeDefined();
    expect(result.employees).toBeDefined();
  });
  it("exposes database hydration as a safe optional capability", async () => {
    const result = await hydrateFromDatabase();
    expect(result).toHaveProperty("configured");
    expect(result).toHaveProperty("hydrated");
  });
});

describe("WOMS remaining checklist coverage", () => {
  it("records employment history and scopes employee access", () => {
    const hr = findUserByEmail("dawit@woms.local")!;
    const employee = findUserByEmail("sara@woms.local")!;
    const entry = addEmploymentHistory(employee.id, hr, { action: "Transferred", detail: "Moved to Operations" });
    expect(entry.action).toBe("Transferred");
    expect(employmentHistory(employee.id, employee).length).toBeGreaterThan(1);
  });
  it("exposes department performance and activity analytics", () => {
    const manager = findUserByEmail("mekdes@woms.local")!;
    const board = dashboard(manager);
    expect(board.departmentPerformance).toBeDefined();
    expect(board.activity).toBeDefined();
    expect(board.userStats.total).toBeGreaterThan(0);
  });
});
