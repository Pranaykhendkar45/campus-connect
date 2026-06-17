// ---- Auth Check (SABSE PEHLE) ----
const currentUser = JSON.parse(localStorage.getItem("cc_current_user"));
if (!currentUser) {
  window.location.href = "login.html";
}

const isTeacher = currentUser && currentUser.role === "teacher";

// ---- Students Data ----
let students = JSON.parse(localStorage.getItem("students")) || [
  {
    id: 1, name: "Pranay Khendkar", branch: "CSE",
    role: "Frontend Developer", location: "Solapur, Maharashtra",
    email: "pranay@gmail.com", phone: "9876543210",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    pic: "https://i.pravatar.cc/300?img=11",
    placed: false
  },
  {
    id: 2, name: "Riya Sharma", branch: "IT",
    role: "UI/UX Designer", location: "Mumbai, Maharashtra",
    email: "riya@gmail.com", phone: "9876543211",
    skills: ["Figma", "UI Design", "UX Research"],
    pic: "https://i.pravatar.cc/300?img=47",
    placed: false
  },
  {
    id: 3, name: "Aman Verma", branch: "CSE",
    role: "Full Stack Developer", location: "Bangalore, Karnataka",
    email: "aman@gmail.com", phone: "9876543212",
    skills: ["Node.js", "MongoDB", "React"],
    pic: "https://i.pravatar.cc/300?img=13",
    placed: false
  },
  {
    id: 4, name: "Neha Patil", branch: "ECE",
    role: "Backend Developer", location: "Pune, Maharashtra",
    email: "neha@gmail.com", phone: "9876543213",
    skills: ["Python", "Django", "REST API"],
    pic: "https://i.pravatar.cc/300?img=47",
    placed: false
  }
];

// ---- Render Cards ----
function showStudents(arr) {
  const grid = document.getElementById("studentGrid");
  if (!grid) return;
  grid.innerHTML = "";

  arr.forEach(function(student) {
    const card = document.createElement("div");
    card.classList.add("student-card");

    const img = document.createElement("img");
    img.src = student.pic;
    img.alt = student.name;

    const blur = document.createElement("div");
    blur.classList.add("blurred-layer");
    blur.style.backgroundImage = `url(${student.pic})`;

    const content = document.createElement("div");
    content.classList.add("card-content");
    content.innerHTML = `
      <h3>${student.name} ${student.placed ? '<span class="placed-badge">✅ Placed</span>' : ''}</h3>
      <p class="role">${student.role}</p>
      <p class="location"><i class="fa-solid fa-location-dot"></i> ${student.location}</p>
      <div class="skills">
        ${student.skills.map(s => `<span class="skill-tag">${s}</span>`).join("")}
      </div>
    `;

    card.appendChild(img);
    card.appendChild(blur);
    card.appendChild(content);
    grid.appendChild(card);
  });
}

showStudents(students);

// ---- Update Stats Cards (real data) ----
function updateStats() {
  const totalEl = document.getElementById("statTotalStudents");
  const placedEl = document.getElementById("statPlacedStudents");
  if (totalEl) totalEl.textContent = students.length;
  if (placedEl) placedEl.textContent = students.filter(s => s.placed).length;
}
updateStats();

// ---- Sidebar ----
const sidebar = document.querySelector(".sidebar");
const hamburgerBtn = document.getElementById("humburgerBtn");

hamburgerBtn.addEventListener("click", function() {
  sidebar.classList.toggle("open");
});

document.getElementById("closeBtn").addEventListener("click", function() {
  sidebar.classList.remove("open");
});

// ---- Logout ----
document.getElementById("logoutBtn").addEventListener("click", function() {
  localStorage.removeItem("cc_current_user");
  window.location.href = "login.html";
});

// ---- Dashboard Filters ----
function applyDashFilters() {
  let filtered = [...students];

  const search = document.getElementById("dashSearchInput").value.toLowerCase();
  const skill = document.getElementById("dashSkillFilter").value;
  const branch = document.getElementById("dashBranchFilter").value;
  const sort = document.getElementById("dashSortFilter").value;

  if (branch) filtered = filtered.filter(s => s.branch === branch);

  if (search) filtered = filtered.filter(s =>
    s.name.toLowerCase().includes(search) ||
    s.role.toLowerCase().includes(search) ||
    s.skills.some(sk => sk.toLowerCase().includes(search))
  );

  if (skill) filtered = filtered.filter(s =>
    s.skills.some(sk => sk.toLowerCase() === skill.toLowerCase())
  );

  if (sort === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") filtered.sort((a, b) => b.name.localeCompare(a.name));

  showStudents(filtered);
}

document.getElementById("dashSearchInput").addEventListener("input", applyDashFilters);
document.getElementById("dashSkillFilter").addEventListener("change", applyDashFilters);
document.getElementById("dashBranchFilter").addEventListener("change", applyDashFilters);
document.getElementById("dashSortFilter").addEventListener("change", applyDashFilters);

// ---- Sidebar User Info ----
const sidebarName = document.querySelector(".user-profile p");
const sidebarRole = document.querySelector(".user-profile span");
if (sidebarName) sidebarName.textContent = currentUser.name;
if (sidebarRole) sidebarRole.textContent = isTeacher ? "Placement Officer" : "Student";
