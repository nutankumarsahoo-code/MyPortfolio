const DEMO_ADMIN_PASSWORD = "Nutan@123";

const loginPanel = document.getElementById("loginPanel");
const dashboard = document.getElementById("dashboard");
const loginMessage = document.getElementById("loginMessage");
const saveMessage = document.getElementById("saveMessage");

const form = document.getElementById("portfolioForm");

function getSavedData() {
    try {
        const saved = localStorage.getItem("portfolioData");

        return saved
            ? { ...DEFAULT_PORTFOLIO_DATA, ...JSON.parse(saved) }
            : { ...DEFAULT_PORTFOLIO_DATA };
    } catch (error) {
        return { ...DEFAULT_PORTFOLIO_DATA };
    }
}

function showDashboard() {
    loginPanel.hidden = true;
    dashboard.hidden = false;
    loadDetails();
}

function loadDetails() {
    const data = getSavedData();

    document.getElementById("name").value = data.name || "";
    document.getElementById("role").value = data.role || "";
    document.getElementById("tagline").value = data.tagline || "";
    document.getElementById("about").value = data.about || "";
    document.getElementById("college").value = data.college || "";
    document.getElementById("course").value = data.course || "";
    document.getElementById("location").value = data.location || "";
    document.getElementById("email").value = data.email || "";
    document.getElementById("photo").value = data.photo || "";
    document.getElementById("cv").value = data.cv || "";
    document.getElementById("github").value = data.github || "";
    document.getElementById("linkedin").value = data.linkedin || "";

    document.getElementById("skills").value =
        (data.skills || []).join(", ");

    document.getElementById("projects").value =
        JSON.stringify(data.projects || [], null, 2);

    document.getElementById("internships").value =
        (data.internships || []).join("\n");

    document.getElementById("achievements").value =
        (data.achievements || []).join("\n");

    document.getElementById("research").value = data.research || "";
}

document.getElementById("loginBtn").addEventListener("click", () => {
    const password = document.getElementById("password").value;

    if (password === DEMO_ADMIN_PASSWORD) {
        loginMessage.textContent = "";
        showDashboard();
    } else {
        loginMessage.textContent = "Incorrect password. Try again.";
    }
});

document.getElementById("password").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        document.getElementById("loginBtn").click();
    }
});

form.addEventListener("submit", event => {
    event.preventDefault();

    let projects;

    try {
        projects = JSON.parse(
            document.getElementById("projects").value
        );

        if (!Array.isArray(projects)) {
            throw new Error("Projects must be an array.");
        }
    } catch (error) {
        saveMessage.textContent =
            "Projects format is invalid. Please check the JSON.";
        return;
    }

    const updatedData = {
        name: document.getElementById("name").value.trim(),
        role: document.getElementById("role").value.trim(),
        tagline: document.getElementById("tagline").value.trim(),
        about: document.getElementById("about").value.trim(),
        college: document.getElementById("college").value.trim(),
        course: document.getElementById("course").value.trim(),
        location: document.getElementById("location").value.trim(),
        email: document.getElementById("email").value.trim(),
        photo: document.getElementById("photo").value.trim(),
        cv: document.getElementById("cv").value.trim(),
        github: document.getElementById("github").value.trim(),
        linkedin: document.getElementById("linkedin").value.trim(),

        skills: document.getElementById("skills").value
            .split(",")
            .map(item => item.trim())
            .filter(Boolean),

        projects: projects,

        internships: document.getElementById("internships").value
            .split("\n")
            .map(item => item.trim())
            .filter(Boolean),

        achievements: document.getElementById("achievements").value
            .split("\n")
            .map(item => item.trim())
            .filter(Boolean),

        research: document.getElementById("research").value.trim()
    };

    try {
        localStorage.setItem(
            "portfolioData",
            JSON.stringify(updatedData)
        );

        saveMessage.textContent =
            "Changes saved successfully! Open your portfolio to see them.";
    } catch (error) {
        saveMessage.textContent =
            "Could not save. Browser storage may be full.";
    }
});

document.getElementById("resetBtn").addEventListener("click", () => {
    const confirmReset = confirm(
        "Reset all portfolio details to the original default information?"
    );

    if (!confirmReset) return;

    localStorage.removeItem("portfolioData");
    loadDetails();

    saveMessage.textContent = "Portfolio details reset to defaults.";
});

document.getElementById("logoutBtn").addEventListener("click", () => {
    dashboard.hidden = true;
    loginPanel.hidden = false;

    document.getElementById("password").value = "";
    loginMessage.textContent = "";
    saveMessage.textContent = "";
});