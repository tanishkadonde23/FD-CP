let selectedRole = "";

// Create particles
function createParticles() {
  const particlesContainer = document.getElementById('particles');
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 10 + 5;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;

    particlesContainer.appendChild(particle);
  }
}

function openModal(role) {
  selectedRole = role;
  document.getElementById("roleTitle").innerText = `${role} Registration`;
  const fieldsContainer = document.getElementById("modalFields");
  fieldsContainer.innerHTML = "";

  if (role === "Farmer") {
    fieldsContainer.innerHTML = `
      <div class="input-group">
        <label for="userName">Full Name</label>
        <input type="text" id="userName" placeholder="Enter your full name">
      </div>
      <div class="input-group">
        <label for="userRegion">Region/Farm Location</label>
        <input type="text" id="userRegion" placeholder="Enter your region">
      </div>
      <div class="input-group">
        <label for="userCrop">Main Crops</label>
        <input type="text" id="userCrop" placeholder="What crops do you grow?">
      </div>
      <div class="input-group">
        <label for="userExperience">Farming Experience (years)</label>
        <input type="number" id="userExperience" placeholder="Years of experience">
      </div>
    `;
  } else if (role === "Expert") {
    fieldsContainer.innerHTML = `
      <div class="input-group">
        <label for="userName">Full Name</label>
        <input type="text" id="userName" placeholder="Enter your full name">
      </div>
      <div class="input-group">
        <label for="userExpertise">Area of Expertise</label>
        <input type="text" id="userExpertise" placeholder="Soil science, irrigation, crops, etc.">
      </div>
      <div class="input-group">
        <label for="userQualifications">Qualifications</label>
        <input type="text" id="userQualifications" placeholder="Degrees, certifications">
      </div>
      <div class="input-group">
        <label for="userExperience">Years of Experience</label>
        <input type="number" id="userExperience" placeholder="Years of experience">
      </div>
    `;
  } else if (role === "Policymaker") {
    fieldsContainer.innerHTML = `
      <div class="input-group">
        <label for="userName">Full Name</label>
        <input type="text" id="userName" placeholder="Enter your full name">
      </div>
      <div class="input-group">
        <label for="userOrganization">Organization/Department</label>
        <input type="text" id="userOrganization" placeholder="Your organization">
      </div>
      <div class="input-group">
        <label for="userPosition">Position/Role</label>
        <input type="text" id="userPosition" placeholder="Your position">
      </div>
      <div class="input-group">
        <label for="userRegion">Region Focus</label>
        <input type="text" id="userRegion" placeholder="Region of focus">
      </div>
    `;
  }

  document.getElementById("userModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("userModal").style.display = "none";
}

function submitDetails() {
  const name = document.getElementById("userName").value || "";
  localStorage.setItem("userRole", selectedRole);
  localStorage.setItem("userName", name);

  if (selectedRole === "Farmer") {
    localStorage.setItem("userRegion", document.getElementById("userRegion").value || "");
    localStorage.setItem("userCrop", document.getElementById("userCrop").value || "");
    localStorage.setItem("userExperience", document.getElementById("userExperience").value || "");
    window.location.href = "farmer.html";
  } else if (selectedRole === "Expert") {
    localStorage.setItem("userExpertise", document.getElementById("userExpertise").value || "");
    localStorage.setItem("userQualifications", document.getElementById("userQualifications").value || "");
    localStorage.setItem("userExperience", document.getElementById("userExperience").value || "");
    window.location.href = "expert.html";
  } else if (selectedRole === "Policymaker") {
    localStorage.setItem("userOrganization", document.getElementById("userOrganization").value || "");
    localStorage.setItem("userPosition", document.getElementById("userPosition").value || "");
    localStorage.setItem("userRegion", document.getElementById("userRegion").value || "");
    window.location.href = "policymaker.html";
  }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
  createParticles();
});
