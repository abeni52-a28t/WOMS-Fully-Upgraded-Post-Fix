-- WOMS relational integrity constraints. Apply after 0001_woms_core.sql.
ALTER TABLE departments ADD CONSTRAINT fk_departments_head_employee FOREIGN KEY (head_employee_id) REFERENCES employees(id) ON DELETE SET NULL, ADD CONSTRAINT fk_departments_parent FOREIGN KEY (parent_department_id) REFERENCES departments(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE employees ADD CONSTRAINT fk_employees_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL, ADD CONSTRAINT fk_employees_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE documents ADD CONSTRAINT fk_documents_uploader FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE RESTRICT, ADD CONSTRAINT fk_documents_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE document_versions ADD CONSTRAINT fk_document_versions_document FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE, ADD CONSTRAINT fk_document_versions_uploader FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE RESTRICT;
--> statement-breakpoint
ALTER TABLE tasks ADD CONSTRAINT fk_tasks_assignee FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE RESTRICT, ADD CONSTRAINT fk_tasks_assigner FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE RESTRICT;
--> statement-breakpoint
ALTER TABLE attendance ADD CONSTRAINT fk_attendance_employee FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE RESTRICT;
--> statement-breakpoint
ALTER TABLE leave_balances ADD CONSTRAINT fk_leave_balances_employee FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE;
--> statement-breakpoint
ALTER TABLE leave_requests ADD CONSTRAINT fk_leave_requests_employee FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE RESTRICT, ADD CONSTRAINT fk_leave_requests_hr FOREIGN KEY (hr_reviewer_id) REFERENCES users(id) ON DELETE SET NULL, ADD CONSTRAINT fk_leave_requests_manager FOREIGN KEY (manager_reviewer_id) REFERENCES users(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE messages ADD CONSTRAINT fk_messages_sender FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE RESTRICT;
--> statement-breakpoint
ALTER TABLE message_recipients ADD CONSTRAINT fk_message_recipients_message FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE, ADD CONSTRAINT fk_message_recipients_user FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE CASCADE;
--> statement-breakpoint
ALTER TABLE notifications ADD CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
--> statement-breakpoint
ALTER TABLE audit_logs ADD CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE inventory_items ADD CONSTRAINT fk_inventory_employee FOREIGN KEY (assigned_employee_id) REFERENCES employees(id) ON DELETE SET NULL, ADD CONSTRAINT fk_inventory_department FOREIGN KEY (assigned_department_id) REFERENCES departments(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE backups ADD CONSTRAINT fk_backups_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE system_settings ADD CONSTRAINT fk_settings_updater FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL;
--> statement-breakpoint
