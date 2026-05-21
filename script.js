const API_URL = "http://localhost:5000/api/projects";

const projectList = document.getElementById("project-list");
const form = document.getElementById("project-form");

// FETCH PROJECTS
async function fetchProjects() {
  const response = await fetch(API_URL);
  const projects = await response.json();

  projectList.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("div");
    card.className = "project-card";

    card.innerHTML = `
      <img src="${project.image || 'https://via.placeholder.com/300'}" alt="Project Image">

      <div class="project-content">
        <h3>${project.title}</h3>

        <p>${project.description}</p>

        <a href="${project.github}" target="_blank">GitHub</a>

        <button onclick="deleteProject('${project._id}')">
          Delete
        </button>
      </div>
    `;

    projectList.appendChild(card);
  });
}

// ADD PROJECT
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const newProject = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    github: document.getElementById("github").value,
    image: document.getElementById("image").value
  };

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newProject)
  });

  form.reset();
  fetchProjects();
});

// DELETE PROJECT
async function deleteProject(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  fetchProjects();
}

fetchProjects();