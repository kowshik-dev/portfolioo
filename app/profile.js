export const profile = {
  name: 'Ikram Hossain (Kowshik)',
  bio: 'MERN stack developer and BUBT student with a focus on backend engineering, APIs and databases.',
  github: 'https://github.com/kowshik-dev',
  linkedin: 'https://www.linkedin.com/in/kowshik-dev/',
  email: 'contact@kowshik.dev',
  photo: '',
  education: 'Bangladesh University of Business and Technology (BUBT)',
};
const base = 'https://github.com/kowshik-dev/';
const old = 'https://raw.githubusercontent.com/kowshik-dev/kowshik-dev.github.io/main/';
export const projects = [
 {slug:'teamsync', name:'TeamSync', repo:'TeamSync', category:'Web applications', type:'Education platform', index:'01', accent:'#c1f87d', summary:'A modular Django platform for organizing student project teams, attendance and progress reports.', problem:'Bring student grouping and academic project administration into one workflow for teachers, students and administrators.', features:['Role-specific dashboards and account management','Balanced group formation, with optional AI assistance','Project attachments and report approval workflows','Attendance marking and Excel import/export'], stack:['Python','Django','HTML','CSS','JavaScript'], flow:['Students & teachers','Role-based apps','Groups & reports'], visual:'teamsync', image:'/showcase/teamsync.png', setup:'Review the README and requirements, configure a local environment, migrate the database and run the Django development server.'},
 {slug:'smart-attendance', name:'Smart Attendance', repo:'Smart_Attendance_Syatem_-IoT-', category:'IoT', type:'Connected system', index:'02', accent:'#80d7ff', summary:'Fingerprint-based employee attendance with a Django web application and ESP32 device integration.', problem:'Connect physical attendance events to employee records while keeping fingerprint templates on the sensor.', features:['Employee, shift and leave management','Fingerprint slot mappings and attendance reporting','Authenticated device API and command polling','ESP32 simulator using the same service layer'], stack:['Python','Django','ESP32','REST API','SQLite'], flow:['AS608 / ESP32','Device API','Attendance service'], visual:'iot', image:'/showcase/smart-attendance.png', setup:'Install requirements in a virtual environment, run migrations and seed_demo, then run the server. Use disposable demo credentials only.'},
 {slug:'student-toolkit', name:'StudentToolkit', repo:'StudentToolkit', category:'Desktop & systems', type:'Academic desktop app', index:'03', accent:'#a9b8ff', summary:'A Java desktop toolkit that brings academic planning, grade calculations and PDF cover pages into one application.', problem:'Reduce repetitive academic tasks through an integrated desktop interface and persistent local storage.', features:['PDF cover page generator','CGPA and SGPA calculation','Marks tracker and semester planning','Local SQLite database'], stack:['Java 17','JavaFX','Maven','SQLite','iText'], flow:['JavaFX interface','Academic tools','SQLite / PDF'], visual:'toolkit', image:old+'toolkit1.png', imageLabel:'Archived project screenshot', setup:'Use Java 17 and Maven; the pom.xml configures the JavaFX plugin (mvn javafx:run).'},
 {slug:'erp', name:'ERP in C', repo:'erp-c', category:'Desktop & systems', type:'Command-line application', index:'04', accent:'#f6b881', summary:'A C-based employee administration and payroll system with separate admin and employee modules.', problem:'Explore how a business-management workflow can be implemented using C modules and file-backed records.', features:['Administrator and employee workflows','Employee directory and payroll functions','CSV-backed persistent records','Separate C source modules'], stack:['C','GCC','CSV'], flow:['Terminal input','Admin / employee','CSV records'], visual:'erp', image:'/showcase/erp.png', setup:'Compile reviewed source with gcc main.c admin.c employee.c -o erp_system. Run with dummy records in a separate folder.'},
];
export const source = repo => base + repo;

export const socials = [
  {name:'GitHub', url:'https://github.com/kowshik-dev', icon:'github'},
  {name:'LinkedIn', url:'https://www.linkedin.com/in/kowshik-dev/', icon:'linkedin'},
  {name:'HackerRank', url:'https://www.hackerrank.com/profile/kowshik_dev', icon:'hackerrank'},
  {name:'LeetCode', url:'https://leetcode.com/u/kowshik-dev/', icon:'leetcode'},
  {name:'Product Hunt', url:'https://www.producthunt.com/@bykowshik', icon:'producthunt'},
  {name:'X / Twitter', url:'https://x.com/bykowshik', icon:'x'},
  {name:'Bluesky', url:'https://bsky.app/profile/bykowshik.bsky.social', icon:'bluesky'},
  {name:'Reddit', url:'https://www.reddit.com/user/bykowshik/', icon:'reddit'},
  {name:'Instagram', url:'https://www.instagram.com/bykowshik/', icon:'instagram'},
  {name:'Facebook', url:'https://www.facebook.com/bykowshik/', icon:'facebook'},
];
