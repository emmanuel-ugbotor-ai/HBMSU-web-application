

  // SCROLL EFFECT FOR INPAGE NAVIGATION
  // Sections to watch (order must match nav)
const sectionIds = [
  "Overview",
  "WhoWillBenefit",
  "WhatYouLearn",
  "Syllabus",
  "Assessment",
  "MoreInformation"
];

const sectionElements = sectionIds.map(id => document.getElementById(id));
const navLinks = document.querySelectorAll(".hbmsu-in-page-navigation-item a");
const mobileDropdownBtn = document.getElementById("dropdownMenuButton1");
const mobileDropdownItems = document.querySelectorAll(".hbmsu-in-page-navigation-dropdown-menu .dropdown-item");

// Helper: Find the section currently in view
function getCurrentSection() {
  const scrollY = window.scrollY || window.pageYOffset;
  // Offset for sticky nav, adjust as needed
  const offset = 250;
  let current = sectionElements[0];

  for (let i = 0; i < sectionElements.length; i++) {
    const section = sectionElements[i];
    if (section && (section.offsetTop - offset) <= scrollY) {
      current = section;
    }
  }
  return current;
}

// Update nav link highlighting
function updateDesktopNav(currentSectionId) {
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === "#" + currentSectionId) {
      link.classList.add("active");
      link.classList.remove("hbmsu-opacity-75");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.classList.add("hbmsu-opacity-75");
      link.removeAttribute("aria-current");
    }
  });
}

// Update mobile dropdown button text
function updateMobileDropdown(currentSectionId) {
  const currentText = document.querySelector(
    `.hbmsu-in-page-navigation-dropdown-menu .dropdown-item[data-target="#${currentSectionId}"]`
  )?.textContent || "Overview";
  if (mobileDropdownBtn) {
    mobileDropdownBtn.textContent = currentText;
  }
}

// Listen to scroll events
window.addEventListener("scroll", () => {
  const currentSection = getCurrentSection();
  if (currentSection) {
    updateDesktopNav(currentSection.id);
    updateMobileDropdown(currentSection.id);
  }
});

// Mobile dropdown click: scroll to section
mobileDropdownItems.forEach(item => {
  item.addEventListener("click", function () {
    const targetId = this.getAttribute("data-target");
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 70, 
        behavior: "smooth"
      });
    }
    // Update dropdown text
    if (mobileDropdownBtn) {
      mobileDropdownBtn.textContent = this.textContent;
    }
  });
});
