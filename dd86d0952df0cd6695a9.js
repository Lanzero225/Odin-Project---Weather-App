import "./styles.css";
import { menu, buildMenu } from "./menu.js";
import {buildDashboard} from "./project.js";
import {buildContact} from "./contact.js";
import { Modal } from "./modal.js";
import {reloadProject, setTaskSubmitHandler, Project, currentProjectId, addTask, addProject, projectList} from "./project.js";

const projectModal  = new Modal({
  openBtnId: "openProjectModal",
  closeBtnId: "closeProjectModal",
  modalId: "projectModal",
  submitBtnId: "submitProjectInput",
  inputIds: ["projectName", "projectDescription", "projectDeadline"], // Your input field IDs
  onSubmit: (data) => {
    // Handle the data from the modal
    console.log("New Project Data:", data);
    addProject(data);
    saveProjects();
    // Example: you could now add it to your project list
    alert(`Project Created:\nName: ${data.projectName}\nDescription: ${data.projectDescription}\nDeadline: ${data.projectDeadline}`);
    loadDashboard();
  }
});

const taskModal  = new Modal({
  openBtnId: "openTaskModal",
    closeBtnId: "closeTaskModal",

  modalId: "taskModal",
  submitBtnId: "submitTaskInput",
  inputIds: ["taskName", "taskDescription", "taskDeadline", "taskImportance"], // Your input field IDs
    onSubmit: setTaskSubmitHandler((data) => {
    addTask(currentProjectId, data);
    saveProjects();
    loadProject();
  })
});


document.addEventListener("DOMContentLoaded", () => {
  const saved = JSON.parse(localStorage.getItem("projectList")) || [];

  projectList.length = 0;

  saved.forEach(p => {
    const project = new Project(p);
    project.projectId = p.projectId;
    project.tasks = p.tasks || [];
    projectList.push(project);
  });

  loadDashboard();
});



function clearContent(){
    const mainDiv = document.getElementById("center-container");
    mainDiv.innerHTML="";
}

document.getElementById('openDashboard').addEventListener('click', () => {
  loadDashboard();
})

function loadDashboard(){
    clearContent();

    const mainDiv = document.getElementById("center-container");
    buildDashboard(mainDiv);
}

function loadProject(){
  clearContent();
  const mainDiv = document.getElementById("center-container");
  reloadProject(currentProjectId, mainDiv);
}



function saveProjects() {
    localStorage.setItem('projectList', JSON.stringify(projectList));
}

