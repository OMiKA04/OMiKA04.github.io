// Add a new project: copy one line, paste it at the top, edit it.
// [title, description, status, technologies, link (optional)]
const rows: [string, string, string, string[], string?][] = [
  ["Nautix Aquarium IoT", "Backend and cloud lead on a university group project: an IoT system that monitors water temperature, pH and turbidity, sending ESP32 telemetry over MQTT to a cloud database.", "Ongoing", ["TypeScript", "Bun", "MQTT", "HiveMQ Cloud", "Supabase", "PostgreSQL", "ESP32"]],
  ["SpendFolio", "A personal expense tracker with REST endpoints to create, view, update, delete and filter transactions by category and date.", "Completed", ["Java", "Spring Boot", "MySQL"], "https://github.com/OMiKA04/SpendFolio"],
  ["Course Enrolment Management", "Coursework application managing students, lecturers, modules and enrolments, with rules for module capacity and semester credit limits.", "Ongoing", ["Java", "Spring Boot"], "https://github.com/OMiKA04/Course-Enrolment-Management"],
  ["Student Attendance System", "Record management with database integration and data validation.", "Completed", ["Python"]],
  ["Flight Data Analysis", "Filtering and reporting on flight datasets.", "Completed", ["Python"]],
  ["OceanAct Website", "A responsive team website where I built interface components.", "Completed", ["HTML", "CSS", "JavaScript"]],
  ["War Card Game", "A command-line card game.", "Completed", ["Python"]],
]

export const projectList = rows.map(([title, shortDescription, createdAt, tech, link = ""], index) => ({
  index, title, shortDescription, createdAt, tech, features: [shortDescription],
  imagePath: "/images/project.svg", githubUrl: link, liveDemoUrl: "", isPrivateRepo: false,
}))
