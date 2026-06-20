-- InnovaSci AI Labs - Extension Migration
-- Phase 2: Newsletter System & Dashboard Support Tables

-- ============================================
-- NEWSLETTER SUBSCRIBERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    status TEXT NOT NULL DEFAULT 'subscribed' CHECK (status IN ('subscribed', 'unsubscribed')),
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    unsubscribed_at TIMESTAMP WITH TIME ZONE,
    unsubscribe_token TEXT UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
    source TEXT NOT NULL DEFAULT 'unknown' CHECK (source IN ('footer', 'blog', 'homepage', 'unknown')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_email ON newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_status ON newsletter_subscribers(status);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_token ON newsletter_subscribers(unsubscribe_token);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_source ON newsletter_subscribers(source);

-- ============================================
-- RESEARCH PROJECTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS research_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    lead_researcher_id UUID REFERENCES users(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('planning', 'active', 'completed', 'paused')),
    progress NUMERIC(3,0) DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    start_date DATE NOT NULL,
    end_date DATE,
    budget NUMERIC(10,2),
    publications_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_research_projects_status ON research_projects(status);
CREATE INDEX IF NOT EXISTS idx_research_projects_lead ON research_projects(lead_researcher_id);

-- ============================================
-- RESEARCH EXPERIMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS research_experiments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES research_projects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'in-progress' CHECK (status IN ('planned', 'in-progress', 'completed', 'failed')),
    result TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_experiments_project ON research_experiments(project_id);
CREATE INDEX IF NOT EXISTS idx_experiments_status ON research_experiments(status);

-- ============================================
-- PUBLICATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS publications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES research_projects(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    journal TEXT NOT NULL,
    publication_date DATE NOT NULL,
    authors TEXT NOT NULL,
    url TEXT,
    doi TEXT UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_publications_project ON publications(project_id);
CREATE INDEX IF NOT EXISTS idx_publications_date ON publications(publication_date);

-- ============================================
-- DEVELOPMENT TASKS / SPRINT TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS sprint_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    assignee_id UUID REFERENCES users(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in-progress', 'review', 'done')),
    priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    story_points INTEGER,
    due_date DATE,
    sprint_number INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_sprint_tasks_status ON sprint_tasks(status);
CREATE INDEX IF NOT EXISTS idx_sprint_tasks_assignee ON sprint_tasks(assignee_id);
CREATE INDEX IF NOT EXISTS idx_sprint_tasks_sprint ON sprint_tasks(sprint_number);

-- ============================================
-- BUG TRACKER TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS bugs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    severity TEXT NOT NULL DEFAULT 'medium' CHECK (severity IN ('critical', 'high', 'medium', 'low')),
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in-progress', 'resolved', 'wontfix')),
    assigned_to_id UUID REFERENCES users(id) ON DELETE SET NULL,
    reported_by_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_bugs_status ON bugs(status);
CREATE INDEX IF NOT EXISTS idx_bugs_severity ON bugs(severity);
CREATE INDEX IF NOT EXISTS idx_bugs_assigned_to ON bugs(assigned_to_id);

-- ============================================
-- DEPLOYMENT STATUS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS deployments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    environment TEXT NOT NULL CHECK (environment IN ('staging', 'production')),
    status TEXT NOT NULL DEFAULT 'in-progress' CHECK (status IN ('in-progress', 'successful', 'failed')),
    version TEXT NOT NULL,
    deployed_by_id UUID REFERENCES users(id) ON DELETE SET NULL,
    deployed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_deployments_environment ON deployments(environment);
CREATE INDEX IF NOT EXISTS idx_deployments_status ON deployments(status);

-- ============================================
-- HR: STAFF RECORDS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS staff_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    department TEXT NOT NULL,
    job_title TEXT NOT NULL,
    hire_date DATE NOT NULL,
    manager_id UUID REFERENCES users(id) ON DELETE SET NULL,
    employment_status TEXT NOT NULL DEFAULT 'active' CHECK (employment_status IN ('active', 'on-leave', 'inactive')),
    performance_rating NUMERIC(3,1),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_staff_records_user ON staff_records(user_id);
CREATE INDEX IF NOT EXISTS idx_staff_records_department ON staff_records(department);
CREATE INDEX IF NOT EXISTS idx_staff_records_status ON staff_records(employment_status);

-- ============================================
-- HR: LEAVE REQUESTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS leave_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    leave_type TEXT NOT NULL CHECK (leave_type IN ('vacation', 'sick', 'personal', 'maternity', 'other')),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    approver_id UUID REFERENCES users(id) ON DELETE SET NULL,
    reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_leave_requests_user ON leave_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_leave_requests_status ON leave_requests(status);

-- ============================================
-- FINANCE: BUDGETS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS budgets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    department TEXT NOT NULL,
    fiscal_year INTEGER NOT NULL,
    allocated_amount NUMERIC(12,2) NOT NULL,
    spent_amount NUMERIC(12,2) DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('draft', 'active', 'closed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_budgets_department ON budgets(department);
CREATE INDEX IF NOT EXISTS idx_budgets_fiscal_year ON budgets(fiscal_year);

-- ============================================
-- FINANCE: TUITION FEES TRACKING TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS tuition_fees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    product_name TEXT NOT NULL,
    amount NUMERIC(10,2) NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'overdue')),
    payment_date DATE,
    due_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_tuition_fees_user ON tuition_fees(user_id);
CREATE INDEX IF NOT EXISTS idx_tuition_fees_status ON tuition_fees(payment_status);

-- ============================================
-- FINANCE: PAYROLL TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS payroll (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    pay_period_start DATE NOT NULL,
    pay_period_end DATE NOT NULL,
    gross_salary NUMERIC(12,2) NOT NULL,
    deductions NUMERIC(12,2) DEFAULT 0,
    net_salary NUMERIC(12,2) NOT NULL,
    payment_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_payroll_user ON payroll(user_id);
CREATE INDEX IF NOT EXISTS idx_payroll_period ON payroll(pay_period_start, pay_period_end);

-- ============================================
-- LEARNING: COURSE CATALOG TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    instructor_id UUID REFERENCES users(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    capacity INTEGER,
    enrolled_count INTEGER DEFAULT 0,
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_courses_status ON courses(status);
CREATE INDEX IF NOT EXISTS idx_courses_instructor ON courses(instructor_id);

-- ============================================
-- LEARNING: TRAINING SCHEDULE TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS training_schedules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    session_date DATE NOT NULL,
    session_time TIME NOT NULL,
    duration_minutes INTEGER,
    location TEXT,
    session_count INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_training_schedules_course ON training_schedules(course_id);
CREATE INDEX IF NOT EXISTS idx_training_schedules_date ON training_schedules(session_date);

-- ============================================
-- LEARNING: STUDENT ENROLLMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    enrollment_date DATE NOT NULL,
    progress NUMERIC(3,0) DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    completion_date DATE,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'dropped')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_enrollments_user ON enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_course ON enrollments(course_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_status ON enrollments(status);

-- Create unique constraint on user_id + course_id
CREATE UNIQUE INDEX IF NOT EXISTS idx_enrollments_user_course ON enrollments(user_id, course_id);

-- ============================================
-- SEED DATA: All 30 Demo Accounts
-- ============================================

-- Executive Leadership Division (5 users)
INSERT INTO users (name, email, role, division, dashboard_access) VALUES
    ('System Administrator', 'admin@innovasci.ai', 'System Administrator', 'Executive Leadership', 'admin'),
    ('Sarah Chen', 'ceo@innovasci.ai', 'CEO', 'Executive Leadership', 'executive'),
    ('Dr. James Mitchell', 'cto@innovasci.ai', 'CTO', 'Executive Leadership', 'executive'),
    ('Lisa Wu', 'cpo@innovasci.ai', 'CPO', 'Executive Leadership', 'executive'),
    ('Michael Turner', 'coo@innovasci.ai', 'COO', 'Executive Leadership', 'executive')
ON CONFLICT (email) DO NOTHING;

-- Research Division (6 users)
INSERT INTO users (name, email, role, division, dashboard_access) VALUES
    ('Dr. Amanda Foster', 'airesearchdir@innovasci.ai', 'AI Research Director', 'Research', 'research'),
    ('Dr. Robert Chen', 'sciresearchdir@innovasci.ai', 'Scientific Research Director', 'Research', 'research'),
    ('Dr. Jennifer Brown', 'edresearchdir@innovasci.ai', 'Educational Research Director', 'Research', 'research'),
    ('Dr. David Patel', 'airesearchsci@innovasci.ai', 'AI Research Scientist', 'Research', 'research'),
    ('Dr. Emily Johnson', 'sciresearchsci@innovasci.ai', 'Scientific Research Scientist', 'Research', 'research'),
    ('Dr. Marcus Lee', 'edresearchsci@innovasci.ai', 'Educational Research Scientist', 'Research', 'research')
ON CONFLICT (email) DO NOTHING;

-- Developers Division (8 users)
INSERT INTO users (name, email, role, division, dashboard_access) VALUES
    ('David Park', 'pm@innovasci.ai', 'Project Manager', 'Developers', 'developers'),
    ('Alex Martinez', 'architect@innovasci.ai', 'Software Architect', 'Developers', 'developers'),
    ('Sarah Kim', 'frontend@innovasci.ai', 'Frontend Engineer', 'Developers', 'developers'),
    ('Thomas Anderson', 'backend@innovasci.ai', 'Backend Engineer', 'Developers', 'developers'),
    ('Jessica Zhang', 'database@innovasci.ai', 'Database Engineer', 'Developers', 'developers'),
    ('Kevin O''Brien', 'devops@innovasci.ai', 'DevOps Engineer', 'Developers', 'developers'),
    ('Amanda Rodriguez', 'qa@innovasci.ai', 'QA Engineer', 'Developers', 'developers'),
    ('Christopher Davis', 'writer@innovasci.ai', 'Technical Writer', 'Developers', 'developers')
ON CONFLICT (email) DO NOTHING;

-- HR Division (2 users)
INSERT INTO users (name, email, role, division, dashboard_access) VALUES
    ('Rachel Green', 'hr.manager@innovasci.ai', 'HR Manager', 'HR', 'hr'),
    ('Patricia Sullivan', 'hr.director@innovasci.ai', 'HR Director', 'HR', 'hr')
ON CONFLICT (email) DO NOTHING;

-- Finance Division (3 users)
INSERT INTO users (name, email, role, division, dashboard_access) VALUES
    ('Jennifer Martinez', 'finance.manager@innovasci.ai', 'Finance Manager', 'Finance', 'finance'),
    ('Robert Williams', 'accountant@innovasci.ai', 'Accountant', 'Finance', 'finance'),
    ('Victoria Thompson', 'cfo@innovasci.ai', 'CFO', 'Finance', 'finance')
ON CONFLICT (email) DO NOTHING;

-- Learning Division (4 users)
INSERT INTO users (name, email, role, division, dashboard_access) VALUES
    ('Brian Clark', 'learning.manager@innovasci.ai', 'Learning Manager', 'Learning', 'learning'),
    ('Elizabeth White', 'academic.director@innovasci.ai', 'Academic Director', 'Learning', 'learning'),
    ('Nathan Harris', 'lms.admin@innovasci.ai', 'LMS Administrator', 'Learning', 'learning'),
    ('Olivia Taylor', 'instructional.designer@innovasci.ai', 'Instructional Designer', 'Learning', 'learning')
ON CONFLICT (email) DO NOTHING;

-- Users Division (1 user)
INSERT INTO users (name, email, role, division, dashboard_access) VALUES
    ('John Smith', 'user@innovasci.ai', 'Platform User', 'Users', 'users')
ON CONFLICT (email) DO NOTHING;
