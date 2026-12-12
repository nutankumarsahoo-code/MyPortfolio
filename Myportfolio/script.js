function getPortfolioData() {
    try {
        const saved = localStorage.getItem("portfolioData");
        if (saved) {
            return {
                ...DEFAULT_PORTFOLIO_DATA,
                ...JSON.parse(saved)
            };
        }
    } catch (error) {
        console.error("Could not load saved portfolio data:", error);
    }

    return { ...DEFAULT_PORTFOLIO_DATA };
}

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value || "";
}

function renderList(id, items) {
    const container = document.getElementById(id);
    container.replaceChildren();

    (items || []).forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        container.appendChild(li);
    });
}

function renderPortfolio() {
    const data = getPortfolioData();

    setText("heroName", data.name);
    setText("heroRole", data.role);
    setText("heroTagline", data.tagline);
    setText("aboutText", data.about);
    setText("collegeText", data.college);
    setText("courseText", data.course);
    setText("locationText", data.location);
    setText("educationCourse", data.course);
    setText("educationCollege", data.college);
    setText("researchText", data.research);
    setText("emailText",data.email);

    const photo = document.getElementById("profileImage");
    photo.src = data.photo || "images/Myimage.jpeg";
    photo.alt = data.name || "Profile photo";

    const github = document.getElementById("githubLink");
    github.href = data.github || "#";

    const linkedin = document.getElementById("linkedinLink");
    linkedin.href = data.linkedin || "#";

    const cv = document.getElementById("cvLink");
    cv.href = data.cv || "#";

    const email = document.getElementById("emailLink");
    email.href = data.email
        ? "mailto:" + data.email
        : "#";

    const skills = document.getElementById("skillsList");
    skills.replaceChildren();

    (data.skills || []).forEach(skill => {
        const span = document.createElement("span");
        span.className = "skill";
        span.textContent = skill;
        skills.appendChild(span);
    });

    const projects = document.getElementById("projectsList");
    projects.replaceChildren();

    (data.projects || []).forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card";

        const heading = document.createElement("h3");
        heading.textContent = project.name || "";

        const description = document.createElement("p");
        description.textContent = project.description || "";

        const tech = document.createElement("p");
        tech.textContent = project.tech || "";

        card.append(heading, description, tech);

        if (project.link) {
            const link = document.createElement("a");
            link.href = project.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "View Project";
            card.appendChild(link);
        }

        projects.appendChild(card);
    });

    renderList("internshipsList", data.internships);
    renderList("achievementsList", data.achievements);

    setText("year", new Date().getFullYear());
}

const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("portfolioTheme") || "light";
applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark")
        ? "light"
        : "dark";

    localStorage.setItem("portfolioTheme", nextTheme);
    applyTheme(nextTheme);
});

renderPortfolio();