// ---- Auth Check ----
const currentUser = JSON.parse(localStorage.getItem("cc_current_user"));
if (!currentUser) window.location.href = "login.html";

const isTeacher = currentUser && currentUser.role === "teacher";



// ---- Show/Hide Add Student button ----
const btnAdd = document.getElementById("btnAdd");
if (btnAdd) btnAdd.style.display = isTeacher ? "flex" : "none";

// ---- Sidebar User Info ----
const sidebarName = document.getElementById("sidebarName");
const sidebarRole = document.getElementById("sidebarRole");
if (sidebarName) sidebarName.textContent = currentUser.name;
if (sidebarRole) sidebarRole.textContent = isTeacher ? "Placement Officer" : "Student";

// ---- Logout ----
document.getElementById("logoutBtn").addEventListener("click", function () {
  localStorage.removeItem("cc_current_user");
  window.location.href = "login.html";
});

// ---- Sidebar toggle ----
const sidebar = document.querySelector(".sidebar");
const hamburgerBtn = document.getElementById("humburgerBtn");
const closeBtn = document.getElementById("closeBtn");

hamburgerBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
closeBtn.addEventListener("click", () => sidebar.classList.remove("open"));
document.addEventListener("click", function (e) {
  if (!sidebar.contains(e.target) && !hamburgerBtn.contains(e.target)) {
    sidebar.classList.remove("open");
  }
});

// ---- Students Data ----
let students = JSON.parse(localStorage.getItem("students")) || [
  {
    id: 1, name: "Pranay Khendkar", branch: "CSE",
    role: "Frontend Developer", location: "Solapur, Maharashtra",
    email: "pranay@gmail.com", phone: "9876543210",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    pic: "https://i.pravatar.cc/300?img=11", placed: false
  },
  {
    id: 2, name: "Riya Sharma", branch: "IT",
    role: "UI/UX Designer", location: "Mumbai, Maharashtra",
    email: "riya@gmail.com", phone: "9876543211",
    skills: ["Figma", "UI Design", "UX Research"],
    pic: "https://i.pravatar.cc/300?img=47", placed: false
  },
  {
    id: 3, name: "Aman Verma", branch: "CSE",
    role: "Full Stack Developer", location: "Bangalore, Karnataka",
    email: "aman@gmail.com", phone: "9876543212",
    skills: ["Node.js", "MongoDB", "React"],
    pic: "https://i.pravatar.cc/300?img=13", placed: false
  },
  {
    id: 4, name: "Neha Patil", branch: "ECE",
    role: "Backend Developer", location: "Pune, Maharashtra",
    email: "neha@gmail.com", phone: "9876543213",
    skills: ["Python", "Django", "REST API"],
    pic: "https://i.pravatar.cc/300?img=47", placed: false
  }
];

if (!isTeacher) {
  const myProfile = students.find(s => s.email === currentUser.email);
  if (!myProfile && btnAdd) {
    btnAdd.style.display = "flex";
  }
}


// ---- Render Cards ----
function showStudents(arr) {
  const grid = document.getElementById("studentGrid");
  const noResults = document.getElementById("noResults");
  grid.innerHTML = "";

  if (arr.length === 0) {
    noResults.style.display = "block";
    return;
  }
  noResults.style.display = "none";
  document.getElementById("studentCount").textContent = `(${arr.length})`;

  arr.forEach(function (student) {
    const card = document.createElement("div");
    card.classList.add("student-card");
    card.addEventListener("click", () => openProfile(student));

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

${!isTeacher && student.email === currentUser.email ? `
<div class="card-actions">
  <i class="fa-regular fa-pen-to-square" title="Edit"
    onclick="event.stopPropagation(); openEdit(${student.id})"></i>
</div>
` : isTeacher ? `
<div class="card-actions">
  <i class="fa-solid fa-phone" title="Call"
    onclick="event.stopPropagation(); window.location.href='tel:${student.phone}'"></i>
  <i class="fa-regular fa-comment" title="Message"
    onclick="event.stopPropagation(); window.location.href='mailto:${student.email}'"></i>
  <i class="fa-regular fa-pen-to-square" title="Edit"
    onclick="event.stopPropagation(); openEdit(${student.id})"></i>
  <i class="fa-regular fa-trash-can delete-btn" title="Delete"
    onclick="event.stopPropagation(); deleteStudent(${student.id})"></i>
  <i class="fa-solid fa-briefcase" title="Mark Placed"
    onclick="event.stopPropagation(); markPlaced(${student.id})"
    style="color:${student.placed ? '#4ade80' : '#aaa'}"></i>
</div>
` : ''}
    `;

    card.appendChild(img);
    card.appendChild(blur);
    card.appendChild(content);
    grid.appendChild(card);
  });
}

// ---- Mark Placed ----
function markPlaced(id) {
  students = students.map(s => s.id === id ? { ...s, placed: !s.placed } : s);
  localStorage.setItem("students", JSON.stringify(students));
  applyFilters();
}

// ---- Delete ----
function deleteStudent(id) {
  if (confirm("Delete this student?")) {
    students = students.filter(s => s.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    applyFilters();
  }
}

// ---- Profile Modal ----
const profileOverlay = document.getElementById("profileOverlay");
document.getElementById("closeProfile").addEventListener("click", () => profileOverlay.classList.remove("active"));
profileOverlay.addEventListener("click", e => { if (e.target === profileOverlay) profileOverlay.classList.remove("active"); });

function openProfile(student) {
  document.getElementById("profilePic").src = student.pic;
  document.getElementById("profileName").textContent = student.name;
  document.getElementById("profileRole").textContent = student.role;
  document.getElementById("profileLocation").textContent = student.location;
  document.getElementById("profileEmail").textContent = student.email || "Not provided";
  document.getElementById("profilePhone").textContent = student.phone || "Not provided";
  document.getElementById("profileBranch").textContent = student.branch || "Not provided";
  document.getElementById("profileSkills").innerHTML =
    student.skills.map(s => `<span class="skill-tag">${s}</span>`).join("");

  // Footer buttons — teacher only
  const footer = document.querySelector("#profileOverlay .modal-footer");
  footer.innerHTML = isTeacher ? `
    <button class="btn-save" onclick="window.location.href='tel:${student.phone}'">
      <i class="fa-solid fa-phone"></i> Call
    </button>
    <button class="btn-save" onclick="window.location.href='mailto:${student.email}'">
      <i class="fa-regular fa-comment"></i> Message
    </button>
  ` : "";

  profileOverlay.classList.add("active");
}

// ---- Add Modal ----
const modalOverlay = document.getElementById("modalOverlay");
if (btnAdd) btnAdd.addEventListener("click", () => modalOverlay.classList.add("active"));
document.getElementById("closeModal").addEventListener("click", () => modalOverlay.classList.remove("active"));
modalOverlay.addEventListener("click", e => { if (e.target === modalOverlay) modalOverlay.classList.remove("active"); });

// Reset
document.getElementById("resetForm").addEventListener("click", () => {
  ["fname", "frole", "femail", "fphone", "fcity", "fpic", "fskills"].forEach(id => {
    document.getElementById(id).value = "";
  });
});

// Save
document.getElementById("saveStudent").addEventListener("click", () => {
  const name = document.getElementById("fname").value.trim();
  const role = document.getElementById("frole").value.trim();
  const city = document.getElementById("fcity").value.trim();
  const skillsRaw = document.getElementById("fskills").value.trim();

  if (!name || !role || !city || !skillsRaw) {
    alert("Please fill all required fields!");
    return;
  }

  const newStudent = {
    id: Date.now(), name, role,
    email: document.getElementById("femail").value.trim(),
    phone: document.getElementById("fphone").value.trim(),
    branch: document.getElementById("fbranch").value,
    location: city,
    skills: skillsRaw.split(",").map(s => s.trim()),
    pic: document.getElementById("fpic").value.trim() || "https://i.pravatar.cc/300?img=5",
    placed: false
  };

  students.push(newStudent);
  localStorage.setItem("students", JSON.stringify(students));
  applyFilters();
  modalOverlay.classList.remove("active");
});

// ---- Edit Modal ----
const editOverlay = document.getElementById("editOverlay");
let currentEditId = null;

document.getElementById("closeEdit").addEventListener("click", () => editOverlay.classList.remove("active"));
document.getElementById("closeEditBtn").addEventListener("click", () => editOverlay.classList.remove("active"));
editOverlay.addEventListener("click", e => { if (e.target === editOverlay) editOverlay.classList.remove("active"); });

function openEdit(id) {
  const student = students.find(s => s.id === id);
  currentEditId = id;
  document.getElementById("ename").value = student.name;
  document.getElementById("erole").value = student.role;
  document.getElementById("eemail").value = student.email || "";
  document.getElementById("ephone").value = student.phone || "";
  document.getElementById("ecity").value = student.location;
  document.getElementById("ebranch").value = student.branch || "CSE";
  document.getElementById("epic").value = student.pic;
  document.getElementById("eskills").value = student.skills.join(", ");
  editOverlay.classList.add("active");
}

document.getElementById("updateStudent").addEventListener("click", () => {
  students = students.map(s => {
    if (s.id !== currentEditId) return s;
    return {
      ...s,
      name: document.getElementById("ename").value.trim(),
      role: document.getElementById("erole").value.trim(),
      email: document.getElementById("eemail").value.trim(),
      phone: document.getElementById("ephone").value.trim(),
      location: document.getElementById("ecity").value.trim(),
      branch: document.getElementById("ebranch").value,
      pic: document.getElementById("epic").value.trim(),
      skills: document.getElementById("eskills").value.split(",").map(s => s.trim())
    };
  });
  localStorage.setItem("students", JSON.stringify(students));
  applyFilters();
  editOverlay.classList.remove("active");
});

// ---- Filters ----
function applyFilters() {
  let filtered = [...students];
  const search = document.getElementById("searchInput").value.toLowerCase();
  const skill = document.getElementById("skillFilter").value;
  const sort = document.getElementById("sortFilter").value;
  const branch = document.getElementById("branchFilter").value;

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

document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("skillFilter").addEventListener("change", applyFilters);
document.getElementById("branchFilter").addEventListener("change", applyFilters);
document.getElementById("sortFilter").addEventListener("change", applyFilters);



// ---- Student View ----
if (!isTeacher) {
  const myProfile = students.find(s => s.email === currentUser.email);

  if (myProfile) {
    // Sirf apni profile dikhe
    showStudents([myProfile]);
  
  } else {
    // Profile nahi hai
    document.getElementById("studentGrid").innerHTML = `
      <div style="grid-column: span 4; text-align:center; padding: 40px;">
        <i class="fa-solid fa-user-plus" style="font-size:50px; color:#4ade80; margin-bottom:16px;"></i>
        <p style="color:#aaa; margin-bottom:16px;">You haven't created your profile yet!</p>
        <button class="btn-add" id="createProfileBtn" style="margin:auto">
          <i class="fa-solid fa-plus"></i> Create My Profile
        </button>
      </div>
    `;
    document.getElementById("createProfileBtn").addEventListener("click", () => {
      document.getElementById("modalOverlay").classList.add("active");
      // Email pre-fill karo
      document.getElementById("femail").value = currentUser.email;
      document.getElementById("femail").readOnly = true;
      return; // Teacher wala code nahi chalega
    });
  }
}

// Teacher — sab students dikhenge
if (isTeacher) {
  showStudents(students);
}



