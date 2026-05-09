var isTableActive = false;
document.addEventListener("DOMContentLoaded", function () {
  const listBtn = document.getElementById("listViewBtn");
  const gridBtn = document.getElementById("gridViewBtn");
  const listTable = document.getElementById("table-list-view");
  const gridTable = document.getElementById("table-grid-view");
  const listViewBtnSvg = document.getElementById("listViewBtnSvg");
  const gridViewBtnSvg = document.querySelectorAll("#gridViewBtnSvg");
  const allCoursesCategory = document.querySelector(
    "#allCoursesCategoryCounter"
  );

  const allCoursesCategoryCounter = document.querySelectorAll(
    `article[data-category="allCoursesCategory"]`
  ).length;
  if (allCoursesCategory)
    allCoursesCategory.innerHTML = allCoursesCategoryCounter;

  function showTable(show, hide) {
    hide.classList.remove("active");
    // Wait for opacity transition to finish before hiding
    setTimeout(() => {
      hide.style.display = "none";
      show.style.display = "block";
      setTimeout(() => {
        show.classList.add("active");
      }, 10); // Allow time for DOM to register display change
    }, 200);
  }

  // Initial state
  if (listTable) {
    listTable.classList.add("active");
    listTable.style.display = "block";
  }

  if (gridTable) {
    gridTable.style.display = "none";
  }

  // Button events
  if (listBtn) {
    listBtn.addEventListener("click", () => {
      isTableActive = false;
      listViewBtnSvg.style.fill = "#000";
      gridViewBtnSvg.forEach((item) => {
        item.style.fill = "#777";
      });

      if (!listTable.classList.contains("active")) {
        showTable(listTable, gridTable);
      }
    });
  }

  if (gridBtn) {
    gridBtn.addEventListener("click", () => {
      listViewBtnSvg.style.fill = "#777";
      gridViewBtnSvg.forEach((item) => {
        item.style.fill = "#000";
      });

      isTableActive = true;
      if (!gridTable.classList.contains("active")) {
        showTable(gridTable, listTable);
        document.querySelectorAll(".data-category-flex").forEach((items) => {
          items.style.display = "table";
        });
      }
    });
  }

  const filterButtons = document.querySelectorAll(".hbmsu-partner-menu-option");
  const courseCards = document.querySelectorAll("[data-category]");
  const courseCounter = document.querySelector("#courseCounter");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Update active state on buttons
      filterButtons.forEach((btn) => {
        btn.classList.remove("hbmsu-partner-menu-option-active");
        btn.classList.remove("text-white");
        btn.classList.add("text-black");

        if (btn.hasAttribute("aria-pressed")) {
          btn.setAttribute("aria-pressed", "false");
        }
      });
      this.classList.add("hbmsu-partner-menu-option-active");
      this.classList.remove("text-black");
      this.classList.add("text-white");

      if (this.hasAttribute("aria-pressed")) {
        this.setAttribute("aria-pressed", "true");
      }
      const filterValue = this.getAttribute("data-filter");

      if (filterValue) {
        // Set links according to filter
        switch (filterValue) {
          case "all":
            autoSetAllCoursesLink("./all_professional_courses.html");
            break;
          case "undergraduate":
            autoSetAllCoursesLink("./all_undergraduate_courses.html");
            break;
          case "graduate":
            autoSetAllCoursesLink("./all_graduate_courses.html");
            break;
          case "phd":
            autoSetAllCoursesLink("./all_phd_courses.html");
            break;
        }
        sliceSchoolArticlesCard(filterValue);
        // Count matching articles
        const count = document.querySelectorAll(
          `article[data-category="${filterValue}"]`
        ).length;
        if (courseCounter) courseCounter.innerHTML = count;
      }

      courseCards.forEach((card) => {
        card.classList.remove("data-category-hidden");
        card.classList.remove("data-category-flex");
        card.classList.remove("data-category-table");

        const cardCategory = card.getAttribute("data-category");

        if (cardCategory === filterValue && isTableActive == false) {
          card.style.display = "table";
          card.classList.add("data-category-flex");
        } else if (cardCategory === filterValue && isTableActive == true) {
          card.style.display = "table";
          card.classList.add("data-category-table");
        } else {
          card.style.display = "none";
          card.classList.add("data-category-hidden");
        }
      });
    });
  });

  // Initialize view with the first button clicked
  const firstButton = document.querySelector(".hbmsu-partner-menu-option");
  const firstButtonGrid = document.querySelector("#gridViewBtn");
  if (firstButton) {
    firstButton.click();
  }
  if (firstButtonGrid) {
    firstButtonGrid.click();
  }
});

document.querySelectorAll(".dropdown-menu .dropdown-item").forEach((item) => {
  item.addEventListener("click", function () {
    const targetId = this.getAttribute("data-target");
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });

      // Optionally close the dropdown (for Bootstrap 4)
      const dropdownMenu = this.closest(".dropdown-menu");
      if (dropdownMenu) {
        dropdownMenu.classList.remove("show");
        const parent = dropdownMenu.closest(".dropdown");
        if (parent) parent.classList.remove("show");
      }
    }
  });
});

function autoSetAllCoursesLink(url) {
  const getElement = document.getElementById("view-all-courses-anchor-tag");
  if (getElement) {
    getElement.setAttribute("href", url);
  }
}

//  SCHOOL ARTICLES CARDS

function sliceSchoolArticlesCard(filterValue) {
  // Select all articles with role="listitem" in your .row container
  var articles = $(
    `.row[role="list"][aria-label="Course cards"] > article[role="listitem"][data-category=${filterValue}]`
  );
  // If there are more than 8, remove the extras
  if (articles.length > 8) {
    articles.slice(8).remove();
  }
}

function limitArticleCards(itemCategory) {
  var limitArticleCardsCounter = document.querySelector(`#${itemCategory}`);
  var articles = $(`.row > div > article[data-category=${itemCategory}]`);
  // If there are more than 8, remove the extras
  if (articles?.length > 8) {
    articles.slice(8).remove();
  }
  if (limitArticleCardsCounter) {
    limitArticleCardsCounter.innerHTML = articles.length;
  }
}
limitArticleCards("limitArticleCard");

function toggleSection(sectionId) {
  const content = document.getElementById(sectionId + "Content");
  const arrow = document.querySelector("#" + sectionId + " .arrow-icon");

  if (content) {
    content.classList.toggle("collapsed");
  }
  if (arrow) {
    arrow.classList.toggle("collapsed");
  }
}

function toggleJobs(type) {
  document.getElementById("academic-jobs").style.display =
    type === "academic" ? "block" : "none";
  document.getElementById("administrative-jobs").style.display =
    type === "administrative" ? "block" : "none";

  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  document
    .querySelector(`.tab-btn[onclick*="${type}"]`)
    .classList.add("active");
}
