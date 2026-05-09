
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "GitHub",
  "C",
  "React JS",
  "DSA"
];


const projects = [

  {
    title:"Personal Portfolio Website",

    description:
    "A simple responsive portfolio website created to showcase my skills and learning journey.",

    tech:
    "HTML, CSS, JavaScript"
  },

  {
    title:"Fake News Detection Prototype",

    description:
    "Built a prototype fake news detection system using multi-source verification during a hackathon.",

    tech:
    "Web Technologies, Replit"
  }

];


const skillsContainer =
document.getElementById("skillsContainer");

const projectsContainer =
document.getElementById("projectsContainer");



skills.forEach(function(skill){

  let skillCard =
  document.createElement("div");

  skillCard.classList.add("skill-card");

  skillCard.innerHTML =
  `<h3>${skill}</h3>`;

  skillsContainer.appendChild(skillCard);

});



projects.forEach(function(project){

  let projectCard =
  document.createElement("div");

  projectCard.classList.add("project-card");

  projectCard.innerHTML = `

    <h3>${project.title}</h3>

    <p>${project.description}</p>

    <p class="tech">${project.tech}</p>

  `;

  projectsContainer.appendChild(projectCard);

});