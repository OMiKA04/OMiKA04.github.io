// Add a new project: copy one line, paste it at the top, edit it.
// [title, description, status, technologies, link (optional)]
const rows: [string, string, string, string[], string?][] = [
  ["Nautix Aquarium IoT", "Backend and cloud lead on a university group project: an IoT system that monitors water temperature, pH and turbidity, sending ESP32 telemetry over MQTT to a cloud database.", "Ongoing", ["TypeScript", "Bun", "MQTT", "HiveMQ Cloud", "Supabase", "PostgreSQL", "ESP32"]],
  ["SpendFolio", "A personal expense tracker with REST endpoints to create, view, update, delete and filter transactions by category and date.", "Completed", ["Java", "Spring Boot", "MySQL"], "https://github.com/OMiKA04/SpendFolio"],
  ["Course Enrolment Management", "Coursework application managing students, lecturers, modules and enrolments, with rules for module capacity and semester credit limits.", "Ongoing", ["Java", "Spring Boot"]],
  ["Flight Data Analysis", "Filtering and reporting on flight datasets.", "Completed", ["Python"], "https://github.com/OMiKA04/Flight-data-analysis-program"],
  ["OceanAct Website", "A responsive team website where I built interface components.", "Completed", ["HTML", "CSS", "JavaScript"]],
]

// Project photos: put files in public/images/projects/ and list them under the exact project title.
// The first photo is also the card cover.
const photos: Record<string, string[]> = {
  "Nautix Aquarium IoT": ["/images/projects/nautix-logo.webp", "/images/projects/nautix-flow.webp"],
  "OceanAct Website": ["/images/projects/oceanact-home.webp", "/images/projects/oceanact-programmes.webp", "/images/projects/oceanact-feedback.webp", "/images/projects/oceanact-profile.webp", "/images/projects/oceanact-sitemap.webp"],
  "Flight Data Analysis": ["/images/projects/flight-histogram.webp", "/images/projects/flight-output.webp"],
  "SpendFolio": ["/images/projects/spendfolio-overview.webp", "/images/projects/spendfolio-transactions.webp", "/images/projects/spendfolio-new-transaction.webp"],
}

export const projectList = rows.map(([title, shortDescription, createdAt, tech, link = ""], index) => ({
  index, title, shortDescription, createdAt, tech, features: [shortDescription],
  images: photos[title] ?? [], imagePath: photos[title]?.[0] ?? "/images/project.svg", githubUrl: link, liveDemoUrl: "", isPrivateRepo: false,
}))
