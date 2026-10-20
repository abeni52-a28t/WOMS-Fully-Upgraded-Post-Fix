import { boolean, date, decimal, index, int, json, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const roles = mysqlTable("roles", {
  id: int("id").autoincrement().primaryKey(),
  roleName: varchar("role_name", { length: 50 }).notNull().unique(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const departments = mysqlTable("departments", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 150 }).notNull().unique(),
  headEmployeeId: int("head_employee_id"),
  parentDepartmentId: int("parent_department_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({ nameIdx: index("idx_departments_name").on(table.name) }));

export const employees = mysqlTable("employees", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").unique(),
  departmentId: int("department_id"),
  fullName: varchar("full_name", { length: 200 }).notNull(),
  nationalId: varchar("national_id", { length: 30 }).unique(),
  jobTitle: varchar("job_title", { length: 150 }).notNull(),
  hireDate: date("hire_date").notNull(),
  phone: varchar("phone", { length: 20 }),
  profilePhotoUrl: text("profile_photo_url"),
  employmentStatus: varchar("employment_status", { length: 20 }).default("Active").notNull(),
}, table => ({ departmentIdx: index("idx_employees_department").on(table.departmentId), statusIdx: index("idx_employees_status").on(table.employmentStatus) }));

export const documents = mysqlTable("documents", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  filePath: text("file_path").notNull(),
  fileType: varchar("file_type", { length: 20 }).notNull(),
  fileSizeKb: int("file_size_kb").notNull(),
  uploadedBy: int("uploaded_by").notNull(),
  departmentId: int("department_id"),
  category: varchar("category", { length: 100 }).notNull(),
  status: varchar("status", { length: 30 }).default("Draft").notNull(),
  currentVersion: int("current_version").default(1).notNull(),
  confidentiality: varchar("confidentiality", { length: 30 }).default("Internal").notNull(),
  tags: json("tags"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({ statusIdx: index("idx_documents_status").on(table.status), categoryIdx: index("idx_documents_category").on(table.category) }));

export const documentVersions = mysqlTable("document_versions", {
  id: int("id").autoincrement().primaryKey(),
  documentId: int("document_id").notNull(),
  versionNumber: int("version_number").notNull(),
  filePath: text("file_path").notNull(),
  uploadedBy: int("uploaded_by").notNull(),
  reviewComment: text("review_comment"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const tasks = mysqlTable("tasks", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  description: text("description"),
  assignedTo: int("assigned_to").notNull(),
  assignedBy: int("assigned_by").notNull(),
  priority: varchar("priority", { length: 20 }).default("Medium").notNull(),
  status: varchar("status", { length: 30 }).default("Assigned").notNull(),
  dueDate: date("due_date").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({ statusDueIdx: index("idx_tasks_status_due").on(table.status, table.dueDate), assigneeIdx: index("idx_tasks_assignee").on(table.assignedTo) }));

export const attendance = mysqlTable("attendance", {
  id: int("id").autoincrement().primaryKey(),
  employeeId: int("employee_id").notNull(),
  workDate: date("work_date").notNull(),
  clockIn: timestamp("clock_in").notNull(),
  clockOut: timestamp("clock_out"),
  totalHours: decimal("total_hours", { precision: 4, scale: 2 }),
  entryMethod: varchar("entry_method", { length: 20 }).default("Self").notNull(),
});

export const leaveBalances = mysqlTable("leave_balances", {
  id: int("id").autoincrement().primaryKey(),
  employeeId: int("employee_id").notNull(),
  leaveType: varchar("leave_type", { length: 50 }).notNull(),
  allocatedDays: int("allocated_days").default(0).notNull(),
  usedDays: int("used_days").default(0).notNull(),
});

export const leaveRequests = mysqlTable("leave_requests", {
  id: int("id").autoincrement().primaryKey(),
  employeeId: int("employee_id").notNull(),
  leaveType: varchar("leave_type", { length: 50 }).notNull(),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  durationDays: int("duration_days").notNull(),
  reason: text("reason"),
  status: varchar("status", { length: 30 }).default("Pending HR").notNull(),
  hrReviewerId: int("hr_reviewer_id"),
  managerReviewerId: int("manager_reviewer_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({ statusIdx: index("idx_leave_status").on(table.status) }));

export const messages = mysqlTable("messages", {
  id: int("id").autoincrement().primaryKey(),
  senderId: int("sender_id").notNull(),
  subject: varchar("subject", { length: 300 }).notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const messageRecipients = mysqlTable("message_recipients", {
  id: int("id").autoincrement().primaryKey(),
  messageId: int("message_id").notNull(),
  recipientId: int("recipient_id").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
});

export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  eventType: varchar("event_type", { length: 50 }).notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  detail: text("detail"),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const auditLogs = mysqlTable("audit_logs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id"),
  action: varchar("action", { length: 100 }).notNull(),
  tableAffected: varchar("table_affected", { length: 100 }).notNull(),
  recordId: int("record_id"),
  oldValue: json("old_value"),
  newValue: json("new_value"),
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: varchar("user_agent", { length: 300 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({ createdIdx: index("idx_audit_created").on(table.createdAt), actionIdx: index("idx_audit_action").on(table.action) }));

export const inventoryItems = mysqlTable("inventory_items", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  category: varchar("category", { length: 80 }).notNull(),
  quantity: int("quantity").default(0).notNull(),
  reorderThreshold: int("reorder_threshold").default(0).notNull(),
  assignedEmployeeId: int("assigned_employee_id"),
  assignedDepartmentId: int("assigned_department_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const backups = mysqlTable("backups", {
  id: int("id").autoincrement().primaryKey(),
  filename: varchar("filename", { length: 255 }).notNull(),
  sizeKb: int("size_kb").notNull(),
  createdBy: int("created_by"),
  verified: boolean("verified").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const systemSettings = mysqlTable("system_settings", {
  settingKey: varchar("setting_key", { length: 100 }).primaryKey(),
  settingValue: json("setting_value").notNull(),
  updatedBy: int("updated_by"),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
