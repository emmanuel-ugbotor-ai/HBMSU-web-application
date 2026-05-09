const responsiveOwlCarouselConfig = {
  0: {
    items: 1,
  },
  576: {
    items: 2,
  },
  768: {
    items: 3,
  },
  992: {
    items: 3,
  },
};

const responsiveOwlCarouselNewConfig = {
  0: {
    items: 1,
  },
  576: {
    items: 2,
  },
  768: {
    items: 3,
  },
  992: {
    items: 4,
  },
};

const responsiveOwlCarouselVideoConfig = {
  0: {
    items: 1,
  },
  576: {
    items: 1,
  },
  768: {
    items: 1,
  },
  992: {
    items: 1,
  },
};

let mouseX = 0;
let mouseY = 0;
let prevMouseX = 0;
let prevMouseY = 0;
let globalMenuClickedBnt;

$(document).ready(function () {
  const menuItems = document.querySelectorAll(".new-hbmsu-menu-item");

  menuItems.forEach((item) => {
    const button = item.querySelector(".new-hbmsu-menu-button");

    item.addEventListener("mouseenter", () => {
      button.classList.add("active");
    });

    item.addEventListener("mouseleave", () => {
      button.classList.remove("active");
    });
  });

  const cursor = $(".cursor");
  const fadeTexts = $(".fade-text");

  // ___________ LANGUAGE ICON TOGGLE __________
  // DETECT THE LANGUAGE FROM LOCAL STORAGE AND SET THE HTML ATTRIBUTES ACCORDINGLY

  const savedLang = localStorage.getItem("hbmsu_selectedLanguage");
  if (!savedLang) {
    // $(".hbmsu-newest-nav").addClass("justify-content-end");
    $("#close-menu").addClass("justify-content-end");
  }
  if (savedLang) {
    const isArabic = savedLang !== "English";
    $("html").attr("dir", isArabic ? "rtl" : "ltr");
    $("html").attr("lang", isArabic ? "ar" : "en");
    $("#rotate-in-arabic").toggleClass("rotate-in-arabic", isArabic);
    $('[data-rotate="arabic"]').toggleClass("rotate-in-arabic", isArabic);
    callApiContent(isArabic ? "ar" : "en");
    $("#languageDropdown").find("span").text(savedLang);

    $("header").attr("dir", "ltr");
    $(".hbmsu-newest-nav").attr("dir", isArabic ? "rtl" : "ltr");
    $(".sidebar").attr("dir", isArabic ? "rtl" : "ltr");
    $("#navbarNav").attr("dir", isArabic ? "rtl" : "ltr");
    $(".side-menu-close-div").attr("dir", isArabic ? "ltr" : "ltr");
    $("#close-menu").css(
      "justify-content",
      isArabic ? "flex-start" : "flex-end",
    );
    // $(".hbmsu-newest-nav").addClass(
    //   isArabic ? "justify-content-start" : "justify-content-end"
    // );
    $(".hbmsu-newest-nav svg.new-hbmsu-arrow-icon").css(
      "transform",
      isArabic ? "rotate(180deg)" : "rotate(0deg)",
    );

    $(".new-hbmsu-dropdown").css(isArabic ? { right: 0 } : { left: 0 });

    const savedFlag = localStorage.getItem("selectedFlag");
    if (savedFlag) {
      $("#languageDropdown").find("img").attr("src", savedFlag);
    }
  }

  // WHEN YOU CLICK ON THE LANGUAGE DROPDOWN, IT WILL SHOW THE DROPDOWN ITEMS

  $(".dropdown-item-custom").on("click", function (e) {
    e.preventDefault();
    resetDeeplyNestedMenu();

    const selectedText = $(this).find("span").text();
    const selectedFlag = $(this).find("img").attr("src");
    const dropdownButton = $("#languageDropdown");
    dropdownButton.find("span").text(selectedText);
    dropdownButton.find("img").attr("src", selectedFlag);

    // Save language to localStorage
    localStorage.setItem("hbmsu_selectedLanguage", selectedText);
    localStorage.setItem("selectedFlag", selectedFlag);

    if (selectedText !== "English") {
      $("html").attr("dir", "rtl").attr("lang", "ar");
      $("#rotate-in-arabic").addClass("rotate-in-arabic");
      $('[data-rotate="arabic"]').addClass("rotate-in-arabic");
      callApiContent("ar");
      window.location.reload();
    } else {
      $("html").attr("dir", "ltr").attr("lang", "en");
      $("#rotate-in-arabic").removeClass("rotate-in-arabic");
      $('[data-rotate="arabic"]').removeClass("rotate-in-arabic");
      callApiContent("en");
      window.location.reload();
    }

    // Reinitialize carousel after language change
    setTimeout(() => {
      handleOWLcarous(
        "#school-carousel-container",
        responsiveOwlCarouselConfig,
      );
      handleOWLcarous("#in-the-news-carousel", responsiveOwlCarouselNewConfig);
      handleOWLcarous(
        "#in-the-news-carousel-two",
        responsiveOwlCarouselNewConfig,
      );
      handleOWLcarous(
        "#in-the-news-carousel-three",
        responsiveOwlCarouselNewConfig,
      );
      handleOWLcarous("#videoCarousel", responsiveOwlCarouselVideoConfig);
      handleOWLcarous("#quotationCarousel", responsiveOwlCarouselVideoConfig);
    }, 100);
  });
  //___________END OF LANGUAGE ICON TOGGLE __________

  // _______   <!-- SECONDARY MENU --> ___________
  // Hide all nested panels initially
  $(".mega-menu-nested-panel").hide();
  const hideWhenisCenterOfExcellenceTriggered = $(
    ".isCenterOfExcellenceTriggered",
  );
  // Handle mouseenter (or click for accessibility) on any LI with a nested panel

  $(".mega-menu-list").on("mouseenter focusin", "li", function () {
    // hideWhenisCenterOfExcellenceTriggered.hide();

    // Hide all panels at this menu level
    $(this).siblings().find(".mega-menu-nested-panel").hide();
    // Show this item's nested panel, if any
    var panel = $(this).children(".mega-menu-nested-panel");
    if (panel.length) {
      // hideWhenisCenterOfExcellenceTriggered.hide();
      panel.show();
    }
    // else {
    //   hideWhenisCenterOfExcellenceTriggered.show();
    // }
  });

  // Hide panel when pointer leaves the LI or the nested panel
  $(".mega-menu-list").on("mouseleave", "li", function () {
    $(this).children(".mega-menu-nested-panel").hide();
  });

  $(".mega-menu-nested-panel").on("mouseleave", function () {
    $(this).hide();
  });

  // Optionally, hide all panels on mouseleave from the whole mega-menu
  $(".mega-menu").on("mouseleave", function () {
    $(this).find(".mega-menu-nested-panel").hide();
  });

  // If you want click-to-open for mobile/keyboard: (optional)
  $(".mega-menu-list").on("click", "li > span, li > a", function (e) {
    var li = $(this).closest("li");
    var panel = li.children(".mega-menu-nested-panel");
    if (panel.length) {
      e.preventDefault();
      e.stopPropagation();
      // Hide all panels at this menu level
      li.siblings().find(".mega-menu-nested-panel").hide();
      // Toggle this one
      panel.toggle();
    }
  });

  // This helps to target owl carousel after initialization
  setTimeout(() => {
    cursorHoverEffects();
  }, 2000);

  handleOWLcarous("#school-carousel-container", responsiveOwlCarouselConfig);
  handleOWLcarous("#in-the-news-carousel", responsiveOwlCarouselNewConfig);
  handleOWLcarous("#in-the-news-carousel-two", responsiveOwlCarouselNewConfig);
  handleOWLcarous(
    "#in-the-news-carousel-three",
    responsiveOwlCarouselNewConfig,
  );
  handleOWLcarous("#videoCarousel", responsiveOwlCarouselVideoConfig);
  handleOWLcarous("#quotationCarousel", responsiveOwlCarouselVideoConfig);

  // --- MOBILE MENU SUPPORT ---

  // _____________ MOBILE MENU TOGGLE _____________

  // Handle menu toggle for mobile view
  $(".menu-expand-icon").on("click", function () {
    if ($(window).width() < 1200) {
      // Mobile view
      $("#mobile-menu").removeClass("d-none").addClass("d-block");
    } else {
      // Desktop view
      $("#menu-container").removeClass("d-none").addClass("d-flex");
    }
  });

  // Close the mobile menu
  $("#close-menu").on("click", function () {
    resetDeeplyNestedMenu();
    $("#mobile-menu").removeClass("d-block").addClass("d-none");
  });

  $("#close-menu-inner").on("click", function () {
    $("#aboutMobileMenu").hide();
    $("#mobile-menu").removeClass("d-block").addClass("d-none");
  });

  // Close the desktop menu
  $(".close-btn").on("click", function () {
    $("#menu-container").removeClass("d-flex").addClass("d-none");
  });

  $(".dropdown").on("click", ".dropdown-item", function (e) {
    e.preventDefault();
    const selectedText = $(this).text();
    $(this).closest(".dropdown").find(".dropdown-toggle").text(selectedText);
  });

  // Utility: Reset all menus to initial state
  // Utility: Show all parent menu buttons and hide all submenus

  function resetMenus(btn) {
    if (btn) {
      rotateMobileMenuItemsWhenClicked(btn, globalMenuClickedBnt);
      btn.addClass("menu-item-no-border");
    }
    if (!btn) {
      globalMenuClickedBnt.removeClass("menu-item-no-border");
      rotateMobileMenuItemsWhenClicked(btn, globalMenuClickedBnt);
    }

    $("#mobile-menu button[aria-haspopup='true']")
      .closest("li")
      .removeClass("d-none");
    $(".submenu").addClass("d-none");
    $("#mobile-menu button[aria-haspopup='true']").attr(
      "aria-expanded",
      "false",
    );
    $("a[aria-haspopup='true']").attr("aria-expanded", "false");
  }

  function resetDeeplyNestedMenu() {
    if (a || submenu || li) {
      a.attr("aria-expanded", "false");
      submenu.addClass("d-none");
      // Reveal all siblings again
      li.siblings("li").removeClass("d-none");
      a.focus();
    }
  }

  // Show only the submenu for the clicked button and hide all other buttons and submenus
  function showSubmenuForButton(btn) {
    globalMenuClickedBnt = btn;
    resetMenus(btn);
    var submenuId = btn.attr("aria-controls");
    btn.attr("aria-expanded", "true");
    var submenu = $("#" + submenuId);
    submenu.removeClass("d-none");
    // Hide all other parent buttons except the one clicked
    $("#mobile-menu button[aria-haspopup='true']")
      .not(btn)
      .closest("li")
      .addClass("d-none");
    submenu.find("a[role='menuitem'], a[aria-haspopup='true']").first().focus();
  }

  function rotateMobileMenuItemsWhenClicked(btn, globalMenuClickedBnt) {
    switch (localStorage.getItem("hbmsu_selectedLanguage")) {
      case "English":
        if (btn) {
          globalMenuClickedBnt.css("flex-direction", "row-reverse");
          globalMenuClickedBnt
            ?.find("i[data-rotate]")
            .css("transform", "rotate(180deg)");
        } else {
          globalMenuClickedBnt.css("flex-direction", "row");

          globalMenuClickedBnt
            ?.find("i[data-rotate]")
            .css("transform", "rotate(0deg)");
        }

        break;
      case "العربي":
        if (btn) {
          globalMenuClickedBnt.css("direction", "ltr");
          globalMenuClickedBnt
            ?.find("i[data-rotate]")
            .css("transform", "rotate(0deg)");
        } else {
          globalMenuClickedBnt?.css("direction", "rtl");
          globalMenuClickedBnt
            ?.find("i[data-rotate]")
            .css("transform", "rotate(180deg)");
        }
        break;
    }
  }

  // --- NESTED SUBMENU SUPPORT ---

  // Utility: Hide all nested submenus within a currently open submenu (except for the direct parent)
  function hideNestedSubmenus(container) {
    container.find("ul.submenu").addClass("d-none");
    container.find("a[aria-haspopup='true']").attr("aria-expanded", "false");
  }

  // Add aria-haspopup/aria-controls to any submenu trigger that has a nested ul (run once on page load)
  // $("#mobile-menu ul.submenu > li").each(function () {
  //   var li = $(this);
  //   var a = li.children("a[role='menuitem']");
  //   var nestedUl = li.children("ul.submenu");
  //   if (nestedUl.length && a.length) {
  //     var nestedId = nestedUl.attr("id");
  //     a.attr({
  //       "aria-haspopup": "true",
  //       "aria-expanded": "false",
  //       "aria-controls": nestedId,
  //     });
  //     a.addClass("has-nested-menu");
  //   }
  // });

  // Top-level menu buttons
  var a, submenu, li;
  $(
    "#about-menu-btn, #schools-menu-btn, #research-menu-btn, #admissions-menu-btn, #partnerwithus-menu-btn",
  ).on("click", function (e) {
    e.preventDefault();
    var btn = $(this);
    var submenuId = btn.attr("aria-controls");
    var isExpanded = btn.attr("aria-expanded") === "true";

    if (!isExpanded) {
      showSubmenuForButton(btn);
    } else {
      resetMenus();
      btn.focus();
      resetDeeplyNestedMenu();
    }
  });

  $("#mobile-menu a[aria-haspopup='true']").on("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    a = $(this);
    var submenuId = a.attr("aria-controls");
    var isExpanded = a.attr("aria-expanded") === "true";
    submenu = $("#" + submenuId);
    li = a.closest("li");
    var parentUl = li.parent("ul.submenu");

    // Hide all siblings (entire <li>) except this one
    li.siblings("li").addClass("d-none");
    // Also hide their submenus and collapse their triggers
    li.siblings("li").each(function () {
      $(this).find("ul.submenu").addClass("d-none");
      $(this).find("a[aria-haspopup='true']").attr("aria-expanded", "false");
    });

    // Hide all nested submenus within this parent submenu except the clicked one
    hideNestedSubmenus(parentUl);

    if (!isExpanded) {
      a.attr("aria-expanded", "true");
      submenu.removeClass("d-none");
      submenu
        .find("a[role='menuitem'], a[aria-haspopup='true']")
        .first()
        .focus();
    } else {
      a.attr("aria-expanded", "false");
      submenu.addClass("d-none");
      // Reveal all siblings again
      li.siblings("li").removeClass("d-none");
      a.focus();
    }
  });

  // Esc and close logic as before
  $("#mobile-menu").on("keydown", function (e) {
    if (e.key === "Escape") {
      resetMenus();
      $("#mobile-menu button[aria-haspopup='true']").first().focus();
    }
  });

  $("#close-menu").on("click keydown", function (e) {
    resetDeeplyNestedMenu();
    if (
      e.type === "click" ||
      (e.type === "keydown" && (e.key === "Enter" || e.key === " "))
    ) {
      $("#mobile-menu").removeClass("d-block").addClass("d-none");
      resetMenus();
    }
  });

  // Prevent clicks on submenu links from bubbling up
  $("#mobile-menu ul[role='menu'] a[role='menuitem']").on(
    "click",
    function (e) {
      e.stopPropagation();
    },
  );

  // --- END OF MOBILE MENU SUPPORT ------------------

  // Add active state to menu items when clicked
  // $(".list-group-item").on("click", function (e) {
  //   $(".list-group-item").removeClass("active");
  //   $(this).addClass("active");
  // });

  $("#back-menu").on("click", function (e) {
    e.preventDefault();
    $("#aboutMobileMenu").hide();
    $("#mobile-menu").removeClass("d-none").addClass("d-block");
    $(".offcanvas").css({
      visibility: "hidden",
      opacity: 0,
      left: "0",
      color: "#FFFFFF80",
    });
  });

  $(".school-health-bg").hover(
    function () {
      // On hover in
      // Hide p tags of others
      $(".school-section-bg p, .school-education-bg p")
        .addClass("hide-p")
        .removeClass("show-p");
      $(".school-section-bg, .school-education-bg")
        .addClass("flex-one")
        .removeClass("flex-two");
      // Show its own p
      $(".school-health-bg p").removeClass("hide-p").addClass("show-p");
      $(".school-health-bg").addClass("flex-two").removeClass("flex-one");
    },
    function () {
      // On hover out, immediately reset
      resetToDefault();
    },
  );

  $(".school-education-bg").hover(
    function () {
      // On hover in
      $(".school-section-bg p, .school-health-bg p")
        .addClass("hide-p")
        .removeClass("show-p");
      $(".school-section-bg, .school-health-bg")
        .addClass("flex-one")
        .removeClass("flex-two");
      $(".school-education-bg p").removeClass("hide-p").addClass("show-p");
      $(".school-education-bg").addClass("flex-two").removeClass("flex-one");
    },
    function () {
      resetToDefault();
    },
  );

  $(".school-section-bg").hover(
    function () {
      resetToDefault();
    },
    function () {
      // No-op, always reset on mouseleave via others
    },
  );

  function checkScroll() {
    fadeTexts.each(function (index) {
      const text = $(this);
      const textPosition = this.getBoundingClientRect().top;
      const screenPosition = $(window).height(); // Trigger point

      if (textPosition < screenPosition) {
        // Add a delay based on the word's position
        setTimeout(() => {
          text.addClass("active"); // Fade in
        }, index * 100); // 100ms delay between words
      } else {
        setTimeout(() => {
          text.removeClass("active"); // Fade out
        }, index * 100);
      }
    });
  }

  $(window).on("scroll", checkScroll);
  checkScroll(); // Initial check
  // Initial check

  // Bind to scroll and resize
  $(window).on("scroll resize", killHoverIfScrolledPast);
  $("#school-articles-container").on("mouseenter", killHoverIfScrolledPast);

  $(document).on("mousemove", function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.css({
      left: mouseX + "px",
      top: mouseY + "px",
    });
  });

  function resetToDefault() {
    // Show first card's p
    $(".school-section-bg p")
      .removeClass("hide-p show-p")
      .css({ opacity: 1, transform: "translateY(0)", display: "block" });
    // Hide others' p
    $(".school-health-bg p, .school-education-bg p")
      .removeClass("hide-p show-p")
      .css({ opacity: 0, transform: "translateY(20px)" });
    // Set flex
    $(".school-section-bg").addClass("flex-two").removeClass("flex-one");
    $(".school-health-bg, .school-education-bg")
      .addClass("flex-one")
      .removeClass("flex-two");
  }

  resetToDefault();

  function handleOWLcarous(className, responsive) {
    let isRTL = $("html").attr("lang") === "ar";

    // Destroy existing carousel before reinitializing
    let carousel = $(className);
    if (carousel.hasClass("owl-loaded")) {
      carousel.trigger("destroy.owl.carousel").removeClass("owl-loaded");
      carousel.find(".owl-stage-outer").children().unwrap();
    }

    let checkIfClassNameExists = $(className).length > 0;

    if (checkIfClassNameExists) {
      $(className).owlCarousel({
        loop: true,
        responsiveClass: true,
        nav: true,
        dots: false,
        autoplay: false,
        autoplayTimeout: 5000,
        margin: 10,
        autoplayHoverPause: false,
        navText: isRTL
          ? [
              '<i class="fas fa-chevron-right text-black"></i>',
              '<i class="fas fa-chevron-left text-black"></i>',
            ]
          : [
              '<i class="fas fa-chevron-left text-black"></i>',
              '<i class="fas fa-chevron-right text-black"></i>',
            ],
        responsive: responsive,
        rtl: isRTL,
      });
    }
  }

  async function callApiContent(selectedLang) {
    localStorage.setItem("selectedLanguage", selectedLang);
    const url = `/api/content?lang=${selectedLang}`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();

      // Using jQuery to update content
      $("#title").text(data.title);
      $("#description").text(data.description);
    } catch (error) {
      // console.error("get Language content failed:", error);
    }
  }

  function cursorHoverEffects() {
    const cursor = $(".cursor");
    const clickableElements = $(
      "button, a, .cursor-card, .owl-prev, .owl-next",
    );

    clickableElements.on("mouseenter", function () {
      cursor.addClass("active");
    });

    clickableElements.on("mouseleave", function () {
      cursor.removeClass("active");
    });

    $(document).on("mouseenter", function () {
      cursor.css("opacity", 1);
    });

    $(document).on("mouseleave", function () {
      cursor.css("opacity", 0);
    });

    let mouseX = 0;
    let mouseY = 0;

    $(document).on("mousemove", function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursor.css({
        left: mouseX + "px",
        top: mouseY + "px",
      });
    });
  }

  function killHoverIfScrolledPast() {
    var container = $("#school-articles-container");
    if (container) {
      var containerOffset = container?.offset()?.top;
      var containerHeight = container?.outerHeight();
      var scrollTop = $(window).scrollTop() + 171;

      // 0.5% of the container height from the top of the element
      var threshold = containerOffset + containerHeight * 0.005;

      // If scrollTop is past the threshold, disable hover
      if (scrollTop > threshold) {
        container.addClass("no-hover");
        if (typeof resetToDefault === "function") resetToDefault();
      } else {
        container.removeClass("no-hover");
      }
    }
  }

  killHoverIfScrolledPast();

  $("#loading_indicator").css("visibility", "visible");

  // BANNER CAROUSEL DYNAMICS

  var carousel = $("#hbnsu-carousel-container");
  if (carousel) {
    var items = carousel.find(".carousel-inner .carousel-item");

    // Remove existing indicators and controls if any
    carousel.find(".carousel-indicators").remove();
    carousel.find(".carousel-control-prev").remove();
    carousel.find(".carousel-control-next").remove();

    // --- DYNAMIC DOTS ---
    var indicators = $(
      '<div class="carousel-indicators" role="tablist"></div>',
    );
    items.each(function (i) {
      indicators.append(
        $("<button>", {
          type: "button",
          "data-bs-target": "#hbnsu-carousel-container",
          "data-bs-slide-to": i,
          class: i === 0 ? "active" : "",
          "aria-current": i === 0 ? "true" : undefined,
          "aria-label": "Go to slide " + (i + 1),
          id: "carousel-slide-" + i + "-tab",
          role: "tab",
          "aria-controls": "carousel-slide-" + i,
          tabindex: i === 0 ? 0 : -1,
        }),
      );
    });

    // Insert indicators before .carousel-inner
    indicators.insertBefore(carousel.find(".carousel-inner"));

    // --- DYNAMIC CONTROLS ---
    var controlPrev = $(
      `<button class="carousel-control-prev" type="button" data-bs-target="#hbnsu-carousel-container" data-bs-slide="prev" aria-label="Previous slide">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>`,
    );
    var controlNext = $(
      `<button class="carousel-control-next" type="button" data-bs-target="#hbnsu-carousel-container" data-bs-slide="next" aria-label="Next slide">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>`,
    );

    // Append controls after .carousel-inner
    carousel.find(".carousel-inner").after(controlPrev, controlNext);
  }

  const navLinks = document.querySelectorAll(".nav-item a");

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      // Remove "active" and opacity from all links
      navLinks.forEach((l) => {
        l.classList.remove("active");
        l.classList.add("hbmsu-opacity-75");
      });

      // Add "active" to the clicked link and remove opacity
      this.classList.add("active");
      this.classList.remove("hbmsu-opacity-75");
    });
  });

  $(".dropdown-item[data-target]").on("click", function () {
    var target = $($(this).data("target"));
    if (target.length) {
      // jQuery doesn't have native smooth scroll, so use the DOM method:
      target[0].scrollIntoView({ behavior: "smooth" });
    }
  });

  setTimeout(function () {
    $("#loading_indicator").addClass("fade-out");
    setTimeout(function () {
      $("#loading_indicator").css("display", "none");
    }, 600);
  }, 1000);

  const facultyArticles = document.querySelectorAll(
    'article[clickable="facultyDetail"]',
  );

  facultyArticles.forEach((article) => {
    // Add pointer cursor
    article.style.cursor = "pointer";
    // Add click event listener
    article.addEventListener("click", function (e) {
      // Prevent navigation if clicking on internal links (email, LinkedIn)
      if (e.target.tagName === "A" || e.target.closest("a")) {
        return;
      }
      // Navigate to FacultyDetail.html
      window.location.href = "./FacultyDetail.html";
    });

    // Hover effect (optional)
    article.addEventListener("mouseenter", function () {
      this.style.opacity = "0.9";
    });

    article.addEventListener("mouseleave", function () {
      this.style.opacity = "1";
    });
  });
});
