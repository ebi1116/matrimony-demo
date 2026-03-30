const profiles = [
  {
    id: 1,
    name: "Priya",
    age: 24,
    religion: "Hindu",
    caste: "Iyer",
    job: "Engineer",
    location: "Chennai",
    rasi: "Mithunam",
    nakshatra: "Rohini",
    img: "https://randomuser.me/api/portraits/women/1.jpg"
  },
  {
    id: 2,
    name: "Arjun",
    age: 28,
    religion: "Hindu",
    caste: "Gounder",
    job: "Doctor",
    location: "Coimbatore",
    rasi: "Simmam",
    nakshatra: "Magam",
    img: "https://randomuser.me/api/portraits/men/2.jpg"
  }
];

// LOGIN
function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email && password) {
    localStorage.setItem("login", "true");
    window.location.href = "home.html";
  } else {
    alert("Enter details");
  }
}

// NAVIGATION
function goHome() { window.location.href = "home.html"; }
function goSearch() { window.location.href = "search.html"; }
function goProfile() { window.location.href = "user.html"; }

// LOAD PROFILES
if (document.getElementById("profiles")) {
  let container = document.getElementById("profiles");

  profiles.forEach(p => {
    container.innerHTML += `
      <div class="profile-card" onclick="viewProfile(${p.id})">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>Age: ${p.age}</p>
        <p>${p.religion} - ${p.caste}</p>
        <p>${p.job}</p>
        <p>${p.location}</p>
        <button>View Full Profile</button>
      </div>
    `;
  });
}

// VIEW PROFILE
function viewProfile(id) {
  localStorage.setItem("profileId", id);
  window.location.href = "profile.html";
}

// PROFILE DETAILS
if (document.getElementById("profileDetails")) {
  let id = localStorage.getItem("profileId");
  let p = profiles.find(x => x.id == id);

  document.getElementById("profileDetails").innerHTML = `
    <img src="${p.img}" width="150">
    <h2>${p.name}</h2>
    <p>Age: ${p.age}</p>
    <p>Religion: ${p.religion}</p>
    <p>Caste: ${p.caste}</p>
    <p>Job: ${p.job}</p>
    <p>Location: ${p.location}</p>

    <h3>Horoscope</h3>
    <p>Rasi: ${p.rasi}</p>
    <p>Nakshatra: ${p.nakshatra}</p>

    <h3>Family</h3>
    <p>Father: Business</p>
    <p>Mother: Homemaker</p>

    <button onclick="alert('Interest Sent')">Send Interest</button>
  `;
}

// SEARCH
function search() {
  let value = document.getElementById("searchInput").value.toLowerCase();
  let results = document.getElementById("results");

  results.innerHTML = "";

  let filtered = profiles.filter(p =>
    p.name.toLowerCase().includes(value) ||
    p.location.toLowerCase().includes(value)
  );

  filtered.forEach(p => {
    results.innerHTML += `<p onclick="viewProfile(${p.id})">${p.name} - ${p.location}</p>`;
  });
}