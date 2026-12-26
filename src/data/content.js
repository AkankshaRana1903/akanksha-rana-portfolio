// All text and links live here. Edit this file to update the site.
export const profile = {
  name: 'Akanksha Rana',
  title: 'Full Stack Developer',
  email: 'akanksharana192006@gmail.com',
  phone: '+91 7814221552',
  linkedin: 'https://linkedin.com/in/akanksha-rana-8132a831a',
  github: '', // paste your GitHub profile URL; the icons appear automatically
  photo: 'profile.jpg', // put your photo at public/profile.jpg
  resume: 'resume.pdf', // put your resume at public/resume.pdf
  // Messages are emailed to you by FormSubmit. Activate it once from the email they send after the first message.
  formEndpoint: 'https://formsubmit.co/ajax/akanksharana192006@gmail.com',
  web3Key: '1e60c0f2-9999-4c2d-b3ed-d7a2e01e6317',
}

// Add more of your photos to public/photos/ and list them here.
export const photos = [
  { src: 'photos/portrait.jpg', alt: 'Akanksha Rana in a pink top on a sunlit balcony' },
]

export const softSkills = ['Communication and collaboration', 'Adaptability and fast learning', 'Problem-solving and analytical thinking']

export const roles = ['Full Stack Developer', 'Backend Developer', 'Software Engineer', 'Problem Solver']

export const about = [
  "I'm a Full Stack Developer with a strong foundation in Data Structures and Algorithms, Object-Oriented Programming and web application development.",
  'I have experience building responsive full-stack applications and RESTful APIs using Java, JavaScript, React.js, Node.js, Express.js, MongoDB and SQL.',
  'I completed a 2-month .NET Developer internship at TechRyde, working with C#, JavaScript, AJAX and SQL Server.',
  'I enjoy exploring technologies, solving development challenges and building scalable and secure applications.',
]

export const skills = [
  { group: 'Frontend', layer: 0, items: ['React.js', 'HTML5', 'CSS', 'Tailwind CSS'] },
  { group: 'Backend', layer: 1, items: ['Node.js', 'Express.js', 'Java', 'Spring Boot', '.NET / ASP.NET MVC', 'RESTful APIs'] },
  { group: 'Databases', layer: 2, items: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQL Server', 'SQL'] },
  { group: 'Programming languages', items: ['Java', 'Python', 'C', 'C++', 'JavaScript (ES6+)', 'C#'] },
  { group: 'Core concepts', items: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'Cloud Computing', 'Computer Networks'] },
  { group: 'Tools', items: ['Git', 'Maven', 'VS Code', 'Postman', 'AWS (EC2, S3)'] },
]

export const experience = {
  role: '.NET Developer Intern',
  company: 'TechRyde Private Limited, Noida',
  duration: '12 October 2026 – 10 December 2026 (completed)',
  stack: ['C#', '.NET / ASP.NET MVC', 'JavaScript', 'AJAX', 'SQL Server'],
  project: 'Dispatch System and Kitchen Display System (KDS)',
  areas: [
    { title: 'Dispatch System', points: ['Worked on Dispatch System workflows, driver management and role-based access control.', 'Debugged order fulfillment, item removal and order status update issues.', 'Investigated database persistence and application state issues.'] },
    { title: 'Kitchen Display System', points: ['Worked on KDS functionality, order routing, category mapping and screen configuration.'] },
    { title: 'Across the codebase', points: ['Analyzed API requests, JavaScript/AJAX interactions and backend controller logic.', 'Collaborated with senior developers to understand application architecture and implement fixes.'] },
  ],
}

// Set repo / demo only when a real URL exists. Buttons stay hidden otherwise.
export const projects = [
  { id: 'crm', name: 'Auto Archive', kind: 'Automobile CRM', repo: '', demo: '',
    stack: ['Next.js', 'Node.js', 'Express', 'TypeScript', 'MongoDB', 'Socket.IO'],
    summary: 'A CRM for automobile records with role-based APIs and real-time updates.',
    points: ['Developed backend REST APIs with role-based access control.', 'Debugged and optimized MongoDB queries.', 'Implemented input validation and secure API handling.', 'Integrated real-time communication using Socket.IO.'] },
  { id: 'finance', name: 'Tally Money', kind: 'Personal Finance Manager', repo: '', demo: '',
    stack: ['React', 'Spring Boot', 'PostgreSQL', 'JWT'],
    summary: 'Secure expense tracking with a dashboard for insights.',
    points: ['Built a secure finance management system.', 'Implemented JWT authentication and bcrypt password hashing.', 'Designed REST APIs with data validation and SQL injection protection.', 'Structured the backend for transaction and financial data.', 'Created a dashboard for tracking expenses and insights.'] },
  { id: 'jobs', name: 'JobLane', kind: 'Job Portal Application', repo: '', demo: '',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    summary: 'Job posting, applications and user management behind protected routes.',
    points: ['Developed backend services for job posting, applications and user management.', 'Built RESTful APIs with JWT authentication.', 'Implemented role-based access and protected routes for admins and users.', 'Designed structured controllers, routes and middleware.'] },
  { id: 'exam', name: 'Online Examination', kind: 'Examination and Certification System', repo: '', demo: '',
    stack: ['React (TypeScript)', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    summary: 'Timed exams, question management and result evaluation.',
    points: ['Developed a full-stack online examination platform.', 'Implemented timed exams and question management.', 'Created result evaluation functionality.', 'Designed REST APIs for exam creation and attempt tracking.', 'Built the interface in React.', 'Integrated JWT authentication and middleware for secure API access.'] },
]

export const certifications = [
  { name: '.NET Development Internship', by: 'TechRyde, 2 months, 2026', icon: 'award' },
  { name: 'CCNA: Introduction to Networks', by: 'Cisco', icon: 'network' },
  { name: 'Introduction to Cybersecurity', by: 'Cisco', icon: 'shield' },
  { name: 'AWS Knowledge: Object Storage', by: 'AWS training badge', icon: 'box' },
  { name: 'Nutanix Certified Associate 6', by: 'Nutanix', icon: 'server' },
  { name: 'Managing Relational Databases', by: 'Coursera', icon: 'db' },
  { name: 'Introductory C Programming', by: 'Coursera', icon: 'code' },
  { name: 'Cloud Computing', by: 'Coursera', icon: 'cloud' },
  { name: 'Adobe India Hackathon', by: 'Round 1 online assessment, participation', icon: 'flag' },
]

export const education = [
  { school: 'Chitkara University, Rajpura', level: 'University', when: '2023 – 2027', score: 'CGPA 8.48' },
  { school: 'Shivalik Model Senior Secondary School', level: 'Class 12', when: '2023', score: '84.4%' },
  { school: 'Mount Carmel School, Jindwari', level: 'Class 10', when: '2021', score: '94%' },
]
