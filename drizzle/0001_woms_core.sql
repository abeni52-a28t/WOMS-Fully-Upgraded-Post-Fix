-- WOMS core schema (MySQL 8+, InnoDB)
CREATE TABLE IF NOT EXISTS roles (id INT AUTO_INCREMENT PRIMARY KEY, role_name VARCHAR(50) NOT NULL UNIQUE, description TEXT, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS departments (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(150) NOT NULL UNIQUE, head_employee_id INT NULL, parent_department_id INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS employees (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NULL UNIQUE, department_id INT NULL, full_name VARCHAR(200) NOT NULL, national_id VARCHAR(30) NULL UNIQUE, job_title VARCHAR(150) NOT NULL, hire_date DATE NOT NULL, phone VARCHAR(20) NULL, profile_photo_url TEXT NULL, employment_status VARCHAR(20) NOT NULL DEFAULT 'Active', created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_employees_department (department_id), INDEX idx_employees_status (employment_status)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS documents (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(300) NOT NULL, file_path TEXT NOT NULL, file_type VARCHAR(20) NOT NULL, file_size_kb INT NOT NULL, uploaded_by INT NOT NULL, department_id INT NULL, category VARCHAR(100) NOT NULL, status VARCHAR(30) NOT NULL DEFAULT 'Draft', current_version SMALLINT NOT NULL DEFAULT 1, confidentiality VARCHAR(30) NOT NULL DEFAULT 'Internal', tags JSON NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_documents_status (status), INDEX idx_documents_category (category), INDEX idx_documents_title (title)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS document_versions (id INT AUTO_INCREMENT PRIMARY KEY, document_id INT NOT NULL, version_number SMALLINT NOT NULL, file_path TEXT NOT NULL, uploaded_by INT NOT NULL, review_comment TEXT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE KEY uq_document_version (document_id, version_number)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS tasks (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(300) NOT NULL, description TEXT NULL, assigned_to INT NOT NULL, assigned_by INT NOT NULL, priority VARCHAR(20) NOT NULL DEFAULT 'Medium', status VARCHAR(30) NOT NULL DEFAULT 'Assigned', due_date DATE NOT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_tasks_status_due (status, due_date), INDEX idx_tasks_assigned_to (assigned_to)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS attendance (id INT AUTO_INCREMENT PRIMARY KEY, employee_id INT NOT NULL, work_date DATE NOT NULL, clock_in DATETIME NOT NULL, clock_out DATETIME NULL, total_hours DECIMAL(4,2) NULL, entry_method VARCHAR(20) NOT NULL DEFAULT 'Self', UNIQUE KEY uq_attendance_employee_date (employee_id, work_date)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS leave_balances (id INT AUTO_INCREMENT PRIMARY KEY, employee_id INT NOT NULL, leave_type VARCHAR(50) NOT NULL, allocated_days SMALLINT NOT NULL DEFAULT 0, used_days SMALLINT NOT NULL DEFAULT 0, UNIQUE KEY uq_leave_balance (employee_id, leave_type)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS leave_requests (id INT AUTO_INCREMENT PRIMARY KEY, employee_id INT NOT NULL, leave_type VARCHAR(50) NOT NULL, start_date DATE NOT NULL, end_date DATE NOT NULL, duration_days SMALLINT NOT NULL, reason TEXT NULL, status VARCHAR(30) NOT NULL DEFAULT 'Pending HR', hr_reviewer_id INT NULL, manager_reviewer_id INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_leave_status (status)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS messages (id BIGINT AUTO_INCREMENT PRIMARY KEY, sender_id INT NOT NULL, subject VARCHAR(300) NOT NULL, body TEXT NOT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_messages_sender (sender_id)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS message_recipients (id BIGINT AUTO_INCREMENT PRIMARY KEY, message_id BIGINT NOT NULL, recipient_id INT NOT NULL, is_read BOOLEAN NOT NULL DEFAULT FALSE, UNIQUE KEY uq_message_recipient (message_id, recipient_id)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS notifications (id BIGINT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, event_type VARCHAR(50) NOT NULL, title VARCHAR(300) NOT NULL, detail TEXT NULL, is_read BOOLEAN NOT NULL DEFAULT FALSE, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_notifications_user_read (user_id, is_read)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS audit_logs (id BIGINT AUTO_INCREMENT PRIMARY KEY, user_id INT NULL, action VARCHAR(100) NOT NULL, table_affected VARCHAR(100) NOT NULL, record_id INT NULL, old_value JSON NULL, new_value JSON NULL, ip_address VARCHAR(45) NULL, user_agent VARCHAR(300) NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_audit_created (created_at), INDEX idx_audit_action (action)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS inventory_items (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(200) NOT NULL, category VARCHAR(80) NOT NULL, quantity INT NOT NULL DEFAULT 0, reorder_threshold INT NOT NULL DEFAULT 0, assigned_employee_id INT NULL, assigned_department_id INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_inventory_quantity (quantity, reorder_threshold)) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS backups (id INT AUTO_INCREMENT PRIMARY KEY, filename VARCHAR(255) NOT NULL, size_kb INT NOT NULL, created_by INT NULL, verified BOOLEAN NOT NULL DEFAULT FALSE, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS system_settings (setting_key VARCHAR(100) PRIMARY KEY, setting_value JSON NOT NULL, updated_by INT NULL, updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP) ENGINE=InnoDB;
--> statement-breakpoint
INSERT IGNORE INTO roles (role_name, description) VALUES ('Administrator','Full system access'), ('Manager','Team and approval access'), ('HR Officer','People operations and leave approvals'), ('Employee','Own work and self-service access'), ('Auditor','Read-only audit and reporting access');
--> statement-breakpoint
