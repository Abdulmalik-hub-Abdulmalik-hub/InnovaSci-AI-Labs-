-- InnovaSci AI Labs - Seed Data
-- Demo login accounts and sample data for testing

-- ============================================
-- DEMO USER ACCOUNTS
-- ============================================

-- System Administrator Account
INSERT INTO users (id, name, email, role, division, dashboard_access) VALUES
('00000000-0000-0000-0000-000000000001', 'System Admin', 'admin@innovasci.ai', 'System Administrator', 'System', '/admin');

-- Executive Accounts
INSERT INTO users (id, name, email, role, division, dashboard_access) VALUES
('00000000-0000-0000-0000-000000000002', 'Sarah Chen', 'ceo@innovasci.ai', 'CEO', 'Executive', '/executive'),
('00000000-0000-0000-0000-000000000003', 'Michael Rodriguez', 'cto@innovasci.ai', 'CTO', 'Executive', '/executive'),
('00000000-0000-0000-0000-000000000004', 'Emily Watson', 'cpo@innovasci.ai', 'CPO', 'Executive', '/executive'),
('00000000-0000-0000-0000-000000000005', 'James Liu', 'coo@innovasci.ai', 'COO', 'Executive', '/executive');

-- Research Accounts
INSERT INTO users (id, name, email, role, division, dashboard_access) VALUES
('00000000-0000-0000-0000-000000000006', 'Dr. Amanda Foster', 'research_director@innovasci.ai', 'Research Director', 'Research', '/research'),
('00000000-0000-0000-0000-000000000007', 'Dr. Robert Kim', 'research_scientist@innovasci.ai', 'Research Scientist', 'Research', '/research');

-- Developers Accounts
INSERT INTO users (id, name, email, role, division, dashboard_access) VALUES
('00000000-0000-0000-0000-000000000008', 'David Park', 'pm@innovasci.ai', 'PM', 'Developers', '/developers'),
('00000000-0000-0000-0000-000000000009', 'Lisa Thompson', 'architect@innovasci.ai', 'Architect', 'Developers', '/developers'),
('00000000-0000-0000-0000-000000000010', 'Chris Johnson', 'fe_engineer@innovasci.ai', 'FE Engineer', 'Developers', '/developers'),
('00000000-0000-0000-0000-000000000011', 'Alex Rivera', 'be_engineer@innovasci.ai', 'BE Engineer', 'Developers', '/developers'),
('00000000-0000-0000-0000-000000000012', 'Nina Patel', 'db_engineer@innovasci.ai', 'DB Engineer', 'Developers', '/developers'),
('00000000-0000-0000-0000-000000000013', 'Tom Wilson', 'devops@innovasci.ai', 'DevOps', 'Developers', '/developers'),
('00000000-0000-0000-0000-000000000014', 'Jessica Lee', 'qa@innovasci.ai', 'QA', 'Developers', '/developers'),
('00000000-0000-0000-0000-000000000015', 'Mark Stevens', 'writer@innovasci.ai', 'Writer', 'Developers', '/developers');

-- HR Accounts
INSERT INTO users (id, name, email, role, division, dashboard_access) VALUES
('00000000-0000-0000-0000-000000000016', 'Rachel Green', 'hr_manager@innovasci.ai', 'HR Manager', 'HR', '/hr'),
('00000000-0000-0000-0000-000000000017', 'Daniel Brown', 'hr_director@innovasci.ai', 'HR Director', 'HR', '/hr');

-- Finance Accounts
INSERT INTO users (id, name, email, role, division, dashboard_access) VALUES
('00000000-0000-0000-0000-000000000018', 'Jennifer Martinez', 'finance_manager@innovasci.ai', 'Finance Manager', 'Finance', '/finance'),
('00000000-0000-0000-0000-000000000019', 'Kevin Taylor', 'accountant@innovasci.ai', 'Accountant', 'Finance', '/finance'),
('00000000-0000-0000-0000-000000000020', 'Susan Anderson', 'cfo@innovasci.ai', 'CFO', 'Finance', '/finance');

-- Learning Accounts
INSERT INTO users (id, name, email, role, division, dashboard_access) VALUES
('00000000-0000-0000-0000-000000000021', 'Brian Clark', 'learning_manager@innovasci.ai', 'Learning Manager', 'Learning', '/learning'),
('00000000-0000-0000-0000-000000000022', 'Dr. Maria Garcia', 'academic_director@innovasci.ai', 'Academic Director', 'Learning', '/learning'),
('00000000-0000-0000-0000-000000000023', 'Eric White', 'lms_admin@innovasci.ai', 'LMS Admin', 'Learning', '/learning');

-- ============================================
-- SAMPLE PRODUCTS
-- ============================================

INSERT INTO products (id, name, slug, short_description, full_description, category, status, icon, created_at) VALUES
('10000000-0000-0000-0000-000000000001', 'InnovaChem LabSuite', 'innovachem-labsuite', 'Open-source virtual chemistry platform for researchers and educators.', 
'## InnovaChem LabSuite

InnovaChem LabSuite is a pioneering open-source virtual chemistry platform designed to democratize chemical research and education. Our platform enables researchers, students, and educators to conduct complex chemical simulations, molecular modeling, and reaction analysis in a fully virtual environment.

### Key Features

- **Molecular Modeling Engine**: Build and visualize complex molecular structures with our advanced 3D rendering engine
- **Reaction Simulation**: Simulate chemical reactions with accurate thermodynamic and kinetic parameters
- **Virtual Lab Bench**: Execute experiments in a realistic virtual laboratory setting
- **Collaboration Tools**: Work with team members in real-time across the globe
- **Open Source**: Fully customizable and extensible platform for the research community

### Use Cases

- Academic research institutions
- Pharmaceutical companies
- Chemical engineering firms
- Educational institutions
- Individual researchers and hobbyists

InnovaChem LabSuite represents our commitment to advancing scientific research through open innovation.', 
'Research Platform', 'published', 'flask-conical', '2024-01-15 10:00:00+00'),

('10000000-0000-0000-0000-000000000002', 'InnovaSci Virtual Labs', 'innovasci-virtual-labs', 'High-fidelity VR-supported virtual labs covering STEAM, Engineering, Health Sciences, and more.', 
'## InnovaSci Virtual Labs

InnovaSci Virtual Labs is a comprehensive high-fidelity virtual reality laboratory platform that transforms how we approach scientific education and research. Our platform supports a wide range of disciplines including STEAM, Engineering, Health/Medical Sciences, Agriculture, and Corporate Training.

### Key Features

- **VR Integration**: Immersive virtual reality experience with haptic feedback support
- **Multi-Discipline Coverage**: Dedicated labs for Physics, Chemistry, Biology, Engineering, Medical Sciences, and Agriculture
- **Real-time Collaboration**: Multi-user virtual environments for team-based learning
- **Assessment Tools**: Built-in evaluation and progress tracking systems
- **Scalable Architecture**: Cloud-based deployment supporting thousands of concurrent users

### Supported Disciplines

- **STEAM Education**: Physics, Chemistry, Biology, Mathematics
- **Engineering**: Mechanical, Electrical, Civil, Aerospace
- **Health/Medical Sciences**: Anatomy, Physiology, Clinical Skills
- **Agriculture**: Soil Science, Plant Biology, Agricultural Engineering
- **Corporate Training**: Safety training, Equipment operation, Compliance

Experience the future of scientific education today.', 
'VR Platform', 'published', 'globe', '2024-02-20 14:30:00+00'),

('10000000-0000-0000-0000-000000000003', 'InnovaSci Open University', 'innovasci-open-university', 'Decentralized distance-learning institutional portal for global education access.', 
'## InnovaSci Open University

InnovaSci Open University is a decentralized distance-learning institutional portal designed to provide accessible, high-quality education to learners worldwide. Our platform breaks down barriers to education by leveraging cutting-edge AI and cloud technologies.

### Key Features

- **Decentralized Architecture**: Blockchain-verified credentials and certificates
- **AI-Powered Personalization**: Adaptive learning paths tailored to individual needs
- **Global Campus**: Connect with learners and educators from around the world
- **Flexible Programs**: Self-paced courses, cohort-based programs, and degree pathways
- **Industry Partnerships**: Collaborations with leading organizations for practical training

### Academic Programs

- **Certificate Programs**: Short-term skill development courses
- **Associate Degrees**: Two-year foundational programs
- **Bachelor Programs**: Four-year comprehensive degree pathways
- **Professional Certifications**: Industry-recognized credentials
- **Executive Education**: Leadership and management programs

Join thousands of learners worldwide in pursuing knowledge without boundaries.', 
'Education Platform', 'published', 'graduation-cap', '2024-03-10 09:00:00+00'),

('10000000-0000-0000-0000-000000000004', 'InnovaSci Open Academy', 'innovasci-open-academy', 'Skill-accelerator platform providing certified courses for career advancement.', 
'## InnovaSci Open Academy

InnovaSci Open Academy is a skill-accelerator platform designed to help professionals rapidly acquire new competencies and earn industry-recognized certifications. Our comprehensive curriculum covers emerging technologies, scientific methodologies, and professional skills.

### Key Features

- **Rapid Learning Paths**: Intensive, focused courses designed for quick skill acquisition
- **Industry Certifications**: Recognized credentials from leading professional bodies
- **Hands-on Projects**: Real-world projects and case studies for practical experience
- **Expert Instructors**: Learn from industry practitioners and academic experts
- **Career Services**: Job placement assistance and career counseling

### Course Categories

- **AI & Machine Learning**: From fundamentals to advanced deep learning
- **Data Science**: Statistics, analytics, and big data technologies
- **Cloud Computing**: AWS, Azure, and Google Cloud certifications
- **Scientific Computing**: Programming for scientific research
- **Professional Skills**: Communication, leadership, and project management

Accelerate your career with certified expertise.', 
'Learning Platform', 'published', 'award', '2024-04-05 11:00:00+00'),

('10000000-0000-0000-0000-000000000005', 'InnovaSci Smart CBT', 'innovasci-smart-cbt', 'Scalable subscription-based computer-based testing platform for assessments.', 
'## InnovaSci Smart CBT

InnovaSci Smart CBT is a scalable, subscription-based computer-based testing platform designed for educational institutions, certification bodies, and corporate training programs. Our platform combines security, accessibility, and advanced analytics to deliver exceptional assessment experiences.

### Key Features

- **Secure Testing Environment**: Anti-cheating measures, proctoring options, and secure browser
- **Adaptive Testing**: AI-powered question selection based on candidate performance
- **Comprehensive Analytics**: Detailed reports on individual and cohort performance
- **Multi-Language Support**: Assessments available in multiple languages
- **API Integration**: Seamless integration with existing LMS and HR systems

### Use Cases

- **Educational Institutions**: Entrance exams, course assessments, certification tests
- **Certification Bodies**: Professional licensing and certification exams
- **Corporate Training**: Employee assessments, compliance testing, skills evaluation
- **Government Agencies**: Civil service exams, licensing tests, recruitment screening

Transform your assessment processes with intelligent testing technology.', 
'Assessment Platform', 'published', 'monitor', '2024-05-12 16:00:00+00'),

('10000000-0000-0000-0000-000000000006', 'InnovaAI Research Assistant', 'innovasci-research-assistant', 'AI-powered research assistant for scientific literature review and hypothesis generation.', 
'## InnovaAI Research Assistant

InnovaAI Research Assistant is an advanced AI-powered tool designed to accelerate scientific research by automating literature review, identifying research trends, and assisting in hypothesis generation.

### Key Features

- **Smart Literature Search**: AI-enhanced search across millions of scientific papers
- **Automated Summarization**: Generate concise summaries of complex research papers
- **Trend Analysis**: Identify emerging research trends and citation patterns
- **Hypothesis Generation**: AI-assisted generation of research hypotheses
- **Collaboration Features**: Share findings and collaborate with research teams

*Coming Soon - Currently in Development*', 
'AI Tool', 'draft', 'brain', '2024-06-01 08:00:00+00');

-- ============================================
-- SAMPLE TEAM MEMBERS
-- ============================================

INSERT INTO team_members (id, name, role, division, title, bio, photo_url, created_at) VALUES
-- Executive Team
('20000000-0000-0000-0000-000000000001', 'Sarah Chen', 'CEO', 'Executive', 'Chief Executive Officer', 
'Sarah Chen is a visionary leader with over 20 years of experience in technology and scientific research. She founded InnovaSci AI Labs with the mission to democratize scientific research through AI-powered tools. Under her leadership, the company has grown from a small research startup to a global organization serving thousands of researchers and educators.', 
'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000002', 'Michael Rodriguez', 'CTO', 'Executive', 'Chief Technology Officer', 
'Michael Rodriguez leads InnovaSci technical strategy and innovation. With a PhD in Computer Science from MIT and extensive experience at leading tech companies, he brings deep technical expertise to drive the companys AI and platform development initiatives.', 
'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000003', 'Emily Watson', 'CPO', 'Executive', 'Chief Product Officer', 
'Emily Watson oversees product development and user experience at InnovaSci. Her background in educational technology and user-centered design ensures our products meet the evolving needs of the research and education communities.', 
'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000004', 'James Liu', 'COO', 'Executive', 'Chief Operating Officer', 
'James Liu manages day-to-day operations and global expansion efforts. His operational expertise has been instrumental in scaling InnovaSci platforms to serve users across multiple continents.', 
'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400', '2024-01-01 00:00:00+00'),

-- Research Team
('20000000-0000-0000-0000-000000000005', 'Dr. Amanda Foster', 'Research Director', 'Research', 'Director of Research', 
'Dr. Amanda Foster leads InnovaSci research initiatives with expertise in computational chemistry and machine learning applications in scientific research. She holds a PhD from Stanford and has published over 50 peer-reviewed papers.', 
'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000006', 'Dr. Robert Kim', 'Research Scientist', 'Research', 'Senior Research Scientist', 
'Dr. Robert Kim specializes in AI-driven drug discovery and molecular modeling. His research has contributed to breakthrough findings in protein structure prediction and virtual screening methodologies.', 
'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000007', 'Dr. Priya Sharma', 'Research Scientist', 'Research', 'Research Scientist - AI/ML', 
'Dr. Priya Sharma focuses on developing machine learning models for scientific data analysis. Her work bridges the gap between cutting-edge AI research and practical scientific applications.', 
'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400', '2024-01-01 00:00:00+00'),

-- Development Team
('20000000-0000-0000-0000-000000000008', 'David Park', 'PM', 'Developers', 'Senior Product Manager', 
'David Park drives product roadmap and development priorities. With a background in both engineering and product management, he ensures our platforms deliver maximum value to users.', 
'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000009', 'Lisa Thompson', 'Architect', 'Developers', 'Solutions Architect', 
'Lisa Thompson designs the technical architecture powering InnovaSci platforms. Her expertise in distributed systems and cloud architecture ensures our solutions are scalable and reliable.', 
'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000010', 'Chris Johnson', 'FE Engineer', 'Developers', 'Senior Frontend Engineer', 
'Chris Johnson crafts the user interfaces that make InnovaSci platforms intuitive and beautiful. His expertise in React and modern web technologies creates exceptional user experiences.', 
'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000011', 'Alex Rivera', 'BE Engineer', 'Developers', 'Senior Backend Engineer', 
'Alex Rivera builds the robust backend systems that power our platforms. With deep expertise in Node.js and distributed systems, Alex ensures our APIs are fast, secure, and scalable.', 
'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000012', 'Nina Patel', 'DB Engineer', 'Developers', 'Database Engineer', 
'Nina Patel manages our data infrastructure and ensures data integrity across all platforms. Her expertise in PostgreSQL and data modeling keeps our systems running smoothly.', 
'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000013', 'Tom Wilson', 'DevOps', 'Developers', 'DevOps Engineer', 
'Tom Wilson maintains our CI/CD pipelines and cloud infrastructure. His work ensures that new features reach users quickly and reliably through automated deployment processes.', 
'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000014', 'Jessica Lee', 'QA', 'Developers', 'QA Engineer', 
'Jessica Lee ensures quality across all InnovaSci products through comprehensive testing strategies. Her attention to detail and testing expertise maintains our high quality standards.', 
'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400', '2024-01-01 00:00:00+00'),

-- HR Team
('20000000-0000-0000-0000-000000000015', 'Rachel Green', 'HR Manager', 'HR', 'HR Manager', 
'Rachel Green leads human resources initiatives at InnovaSci. Her focus on employee development and company culture has helped build a world-class team.', 
'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400', '2024-01-01 00:00:00+00'),

-- Finance Team
('20000000-0000-0000-0000-000000000016', 'Jennifer Martinez', 'Finance Manager', 'Finance', 'Finance Manager', 
'Jennifer Martinez oversees financial operations and planning. Her strategic approach to financial management supports InnovaSci sustainable growth.', 
'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400', '2024-01-01 00:00:00+00'),

-- Learning Team
('20000000-0000-0000-0000-000000000017', 'Brian Clark', 'Learning Manager', 'Learning', 'Learning & Development Manager', 
'Brian Clark leads educational content development and learning initiatives. His expertise in instructional design ensures our platforms deliver effective learning experiences.', 
'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400', '2024-01-01 00:00:00+00'),

('20000000-0000-0000-0000-000000000018', 'Dr. Maria Garcia', 'Academic Director', 'Learning', 'Academic Director', 
'Dr. Maria Garcia sets academic standards and curriculum direction. With a background in educational technology and curriculum design, she ensures academic excellence across all programs.', 
'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400', '2024-01-01 00:00:00+00');

-- ============================================
-- SAMPLE BLOG POSTS
-- ============================================

INSERT INTO blog_posts (id, title, slug, content, author_id, published_at, created_at) VALUES
('30000000-0000-0000-0000-000000000001', 'The Future of AI in Scientific Research', 'future-ai-scientific-research', 
'## The Future of AI in Scientific Research

Artificial intelligence is revolutionizing how we conduct scientific research. At InnovaSci, we are at the forefront of this transformation, developing tools that help researchers work faster and more efficiently than ever before.

### Key Trends

1. **Automated Literature Review**: AI can now scan and summarize thousands of research papers in minutes
2. **Predictive Modeling**: Machine learning models can predict experimental outcomes
3. **Virtual Laboratories**: VR and AI combine to create immersive research environments
4. **Collaborative Research**: AI platforms enable seamless global collaboration

### Our Vision

We believe that AI should augment human creativity and expertise, not replace it. Our tools are designed to handle repetitive tasks while freeing researchers to focus on innovation and discovery.

### Looking Ahead

The next decade will see unprecedented advances in scientific research powered by AI. From drug discovery to climate science, AI will help us solve some of humanity greatest challenges.', 
'00000000-0000-0000-0000-000000000006', '2024-06-15 10:00:00+00', '2024-06-10 08:00:00+00'),

('30000000-0000-0000-0000-000000000002', 'Revolutionizing Education Through Virtual Labs', 'revolutionizing-education-virtual-labs', 
'## Revolutionizing Education Through Virtual Labs

Traditional laboratory education faces many challenges: expensive equipment, safety concerns, and limited access for students in remote areas. Virtual labs are transforming this landscape.

### Breaking Barriers

Virtual laboratories democratize access to scientific education. Students anywhere can perform experiments that were previously only possible in well-funded institutions.

### Real-World Impact

Our InnovaSci Virtual Labs platform has already been adopted by over 500 educational institutions worldwide, enabling millions of students to engage in hands-on science learning.

### The Technology Behind Virtual Labs

Modern virtual labs combine:
- High-fidelity 3D rendering
- Realistic physics simulations
- AI-driven adaptive learning
- Collaborative multiplayer environments

### The Future is Virtual

We predict that within the next decade, every student will have access to virtual laboratory experiences as part of their science education.', 
'00000000-0000-0000-0000-000000000007', '2024-06-10 14:00:00+00', '2024-06-05 09:00:00+00'),

('30000000-0000-0000-0000-000000000003', 'InnovaChem LabSuite: One Year of Open Source Innovation', 'innovachem-one-year-open-source', 
'## InnovaChem LabSuite: One Year of Open Source Innovation

One year ago, we released InnovaChem LabSuite as an open-source project. Today, we celebrate the incredible community that has grown around this platform.

### Community Milestones

- **10,000+ Downloads**: The platform has been downloaded over 10,000 times
- **200+ Contributors**: Researchers from 50+ countries have contributed improvements
- **50+ Published Papers**: Research using LabSuite has been published in peer-reviewed journals
- **20+ Institutional Partners**: Universities and research centers have adopted the platform

### Technical Achievements

The open-source model has accelerated development significantly. Community contributions have added features we never imagined, from specialized reaction pathways to integration with laboratory equipment.

### Join Our Community

We welcome researchers, educators, and developers to join our open-source community. Together, we can build the future of chemical research tools.', 
'00000000-0000-0000-0000-000000000006', '2024-06-05 11:00:00+00', '2024-06-01 10:00:00+00');

-- ============================================
-- SAMPLE CAREERS
-- ============================================

INSERT INTO careers (id, title, department, location, type, description, created_at) VALUES
('40000000-0000-0000-0000-000000000001', 'Senior AI Research Scientist', 'Research', 'Remote / San Francisco, CA', 'Full-time', 
'We are looking for a Senior AI Research Scientist to join our research team. You will work on cutting-edge AI projects that advance scientific discovery. Ideal candidates have a PhD in Machine Learning, Computer Science, or related field, with experience in scientific AI applications.', 
'2024-06-01 00:00:00+00'),

('40000000-0000-0000-0000-000000000002', 'Full Stack Developer', 'Engineering', 'Remote', 'Full-time', 
'Join our engineering team to build the next generation of scientific platforms. We need developers with experience in React, Node.js, and cloud technologies. Experience with scientific software is a plus.', 
'2024-06-01 00:00:00+00'),

('40000000-0000-0000-0000-000000000003', 'Product Designer', 'Design', 'San Francisco, CA / Remote', 'Full-time', 
'We are seeking a Product Designer who can create intuitive and beautiful user experiences for our scientific platforms. You should have a strong portfolio demonstrating expertise in SaaS product design.', 
'2024-06-01 00:00:00+00'),

('40000000-0000-0000-0000-000000000004', 'Technical Writer', 'Content', 'Remote', 'Contract', 
'Help us document our platforms and create educational content. We need writers with technical backgrounds who can explain complex scientific concepts clearly.', 
'2024-06-01 00:00:00+00'),

('40000000-0000-0000-0000-000000000005', 'DevOps Engineer', 'Engineering', 'Remote', 'Full-time', 
'Manage our cloud infrastructure and CI/CD pipelines. Experience with AWS, Kubernetes, and Terraform is required. You will help ensure our platforms are reliable and scalable.', 
'2024-06-01 00:00:00+00'),

('40000000-0000-0000-0000-000000000006', 'HR Coordinator', 'HR', 'San Francisco, CA', 'Full-time', 
'Support our growing team with recruiting, onboarding, and employee relations. This is a great opportunity for someone early in their HR career who wants to make an impact.', 
'2024-06-01 00:00:00+00');

-- ============================================
-- SAMPLE CONTACT SUBMISSIONS
-- ============================================

INSERT INTO contact_submissions (id, name, email, message, created_at) VALUES
('50000000-0000-0000-0000-000000000001', 'John Smith', 'john.smith@university.edu', 
'I am interested in licensing InnovaSci Virtual Labs for our university. Could you please provide more information about pricing and implementation?', 
'2024-06-15 14:30:00+00'),

('50000000-0000-0000-0000-000000000002', 'Maria Garcia', 'maria@techcorp.com', 
'We are a pharmaceutical company looking to integrate your AI tools into our research workflow. Would love to schedule a demo.', 
'2024-06-14 09:15:00+00'),

('50000000-0000-0000-0000-000000000003', 'David Chen', 'dchen@school.edu', 
'Our school district is interested in deploying Smart CBT for student assessments. What are the options for educational institutions?', 
'2024-06-13 16:45:00+00');