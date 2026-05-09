## Structural & Layout Updates

## Updates for Mega Menu

### Before :

```html
<header class="header" role="banner">
  <div
    class="hbmsu-bg-gray d-flex justify-content-between align-items-center  py-lg-3 py-2 px-lg-4 px-2"
  >
    <!-- PRIMARY MENU -->

    <nav
      class="d-flex justify-content-between align-items-center w-100"
      aria-label="Main toolbar"
    >
      <!-- menu here..... -->
    </nav>

    <!-- MOBILE MENU -->

    <div
      id="mobile-menu"
      class="d-none position-fixed top-0 start-0 w-100 h-100 hbmsu-bg-primary text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Main mobile menu"
    >
      <!-- menu here..... -->
    </div>
  </div>

  <!-- SIDE BAR MENU ITEMS -->

  <div id="menu-container" class="d-none">
    <div
      class="sidebar position-fixed top-0 end-0 text-white overflow-auto h-100 hbmsu-bg-primary d-flex flex-column hbmsu-w-400"
    >
      <!-- menu here..... -->
    </div>
  </div>

  <!-- SECONDARY MENU -->

  <nav class="navbar navbar-expand-lg main-nav p-lg-3 p-2 ">
    <div
      class="collapse navbar-collapse d-flex justify-content-between align-items-center gap-4"
      id="navbarNav"
    >
      <div class="logo-sub-header ">
        <a href="./index.html" rel="noreferrer" class="d-block logo-wrapper">
          <img
            src="assets/icons/logotransparent.svg"
            alt="Hamdan Bin Mohammed Smart University Logo"
            aria-hidden="true"
            class="hbmsu-logo h-100"
          />
        </a>
      </div>

      <ul class="navbar-nav justify-content-end d-none d-xl-flex gap-4">
        <!-- main menu goes here ..... -->
      </ul>

      <div class="menu-expand-icon">
        <img
          src="./assets/icons/Expand.png"
          alt="expand menu"
          aria-hidden="true"
          class="menu-expand-img cursor-card"
        />
        <div class="d-flex justify-content-end">
          <img
            src="./assets/icons/expand-mobile-menu.svg"
            alt="mobile expand icon"
            aria-hidden="true"
            class="mobile-menu-expand-img cursor-card"
          />
        </div>
      </div>
    </div>
  </nav>
</header>
```

---

### After:

```html
<header class="header" role="banner">
  <div
    class="hbmsu-bg-gray d-flex justify-content-between align-items-center  py-lg-3 py-2 px-lg-4 px-2"
  >
    <!-- PRIMARY MENU -->

    <nav
      class="d-flex justify-content-between align-items-center w-100"
      aria-label="Main toolbar"
    >
      <!-- menu here..... -->
    </nav>

    <!-- MOBILE MENU -->

    <div id="mobile-menu" class="d-none position-fixed top-0 start-0 w-100 h-100 hbmsu-bg-primary text-white"
        role="dialog" aria-modal="true" aria-label="Main mobile menu">
        <div class="container py-3">
          <div class="d-flex px-4 pt-4 gap-3" id="close-menu">
            <span>Close</span>
            <img src="./assets/icons/close.svg" alt="Close menu" role="button" tabindex="0"
              aria-label="Close mobile menu" class="" />
          </div>

          <ul class="list-unstyled mt-4" role="menu" aria-label="Mobile navigation links">

             <!-- Research with submenu -->
            <li class="border-bottom p-0 fw-bold fs-6 chervon-mobile-menu position-relative" role="none">
              <button
                class="d-flex justify-content-between align-items-center text-white text-decoration-none bg-transparent border-0 w-100 p-4 "
                role="menuitem" aria-haspopup="true" aria-expanded="false" aria-controls="ResearchSubMenuMobileItems"
                id="research-menu-btn" tabindex="0">
                <span>Research</span>
                <i class="bi bi-chevron-right chervon-mobile-menu" data-text="Research" data-rotate="arabic"
                  aria-hidden="true"></i>
              </button>

              <ul id="ResearchSubMenuMobileItems" class="submenu d-none list-unstyled mt-2" role="menu"
                aria-label="Research submenu" aria-labelledby="research-menu-btn">


                <li role="none">
                  <a href="./Publications_and_Journals_L.html" role="menuitem" tabindex="-1"
                    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3">
                    Publications and Journals
                    <i class="bi bi-arrow-right" aria-hidden="true" role="presentation" data-rotate="arabic"></i>
                  </a>
                </li>
                <li role="none">
                  <a href="./Grants_and_Endowments_L.html" role="menuitem" tabindex="-1"
                    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3">
                    Grants and Endowment
                    <i class="bi bi-arrow-right" aria-hidden="true" role="presentation" data-rotate="arabic"></i>
                  </a>
                </li>


                <li role="none">
                  <a href="./investment_fund.html" role="menuitem" tabindex="-1"
                    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3">
                    HBMSU Conference
                    <i class="bi bi-arrow-right" aria-hidden="true" role="presentation" data-rotate="arabic"></i>
                  </a>
                </li>
              </ul>

            </li>

                </ul>
        </div>
      </div>
    </div>
      <!-- menu here..... -->
    </div>
  </div>

  <!-- SIDE BAR MENU ITEMS -->

  <div id="menu-container" class="d-none sidebar-menu">
    <div
      class="sidebar position-fixed top-0 end-0 text-white overflow-auto h-100 hbmsu-bg-primary d-flex flex-column hbmsu-w-400"
    >
      <!-- menu here..... -->
    </div>
  </div>

  <!-- SECONDARY MENU -->

  <nav class="navbar navbar-expand-lg main-nav p-lg-3 p-2 ">
    <div
      class="collapse navbar-collapse d-flex justify-content-between align-items-center gap-4"
      id="navbarNav"
    >
      <div class="logo-sub-header ">
        <a href="./index.html" rel="noreferrer" class="d-block logo-wrapper">
          <img
            src="assets/icons/logotransparent.svg"
            alt="Hamdan Bin Mohammed Smart University Logo"
            aria-hidden="true"
            class="hbmsu-logo h-100"
          />
        </a>
      </div>

      <nav class="hbmsu-newest-nav d-flex navbar-nav d-none d-xl-flex gap-4">
        <!-- About Menu -->
        <div class="new-hbmsu-menu-item">
          <button class="new-hbmsu-menu-button">
            About
            <svg
              class="new-hbmsu-chevron"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <div class="new-hbmsu-dropdown">
            <a href="./leadership.html" class="new-hbmsu-dropdown-item">
              Leadership
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a href="./hbmsu_glance.html" class="new-hbmsu-dropdown-item">
              HBMSU At a Glance
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a href="./why_hbmsu.html" class="new-hbmsu-dropdown-item">
              Why HBMSU
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a href="./testimonials.html" class="new-hbmsu-dropdown-item">
              Testimonials
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a href="./our_partners.html" class="new-hbmsu-dropdown-item">
              Our Partners
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </div>

        <!-- Schools Menu -->
        <div class="new-hbmsu-menu-item">
          <button class="new-hbmsu-menu-button">
            School
            <svg
              class="new-hbmsu-chevron"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <div class="new-hbmsu-dropdown">
            <a
              href="./our_school_business.html"
              class="new-hbmsu-dropdown-item"
            >
              School of Business & Quality Management
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a
              href="./our_school_business.html"
              class="new-hbmsu-dropdown-item"
            >
              School of Health & Environmental Studies
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a
              href="./our_school_business.html"
              class="new-hbmsu-dropdown-item"
            >
              School of e-Education
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </div>

        <!-- Research Menu -->
        <div class="new-hbmsu-menu-item">
          <button class="new-hbmsu-menu-button">
            Research
            <svg
              class="new-hbmsu-chevron"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <div class="new-hbmsu-dropdown">
            <a
              href="./Publications_and_Journals_L.html"
              class="new-hbmsu-dropdown-item"
            >
              Publications & Journals
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a
              href="./Grants_and_Endowments_L.html"
              class="new-hbmsu-dropdown-item"
            >
              Grants & Awards
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a href="./HBMSUConference_L.html" class="new-hbmsu-dropdown-item">
              HBMSU Conference
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </div>

        <!-- Admissions Menu -->
        <div class="new-hbmsu-menu-item">
          <button class="new-hbmsu-menu-button">
            Admissions
            <svg
              class="new-hbmsu-chevron"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <div class="new-hbmsu-dropdown">
            <a
              href="./Admission_Requirements_L.html"
              class="new-hbmsu-dropdown-item"
            >
              Admission Requirements
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a
              href="./Tuitions_and_Fees_L.html"
              class="new-hbmsu-dropdown-item"
            >
              Tuitions & Fees
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a
              href="./Recognition_of_Prior_Learning_RPL.html"
              class="new-hbmsu-dropdown-item"
            >
              Recognition of Prior Learning (RPL)
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a
              href="./Scholarship_and_Financial_Aid_L.html"
              class="new-hbmsu-dropdown-item"
            >
              Scholarship and Financial Aid
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </div>

        <!-- Partner With Us Menu -->
        <div class="new-hbmsu-menu-item">
          <button class="new-hbmsu-menu-button">
            Partner With Us
            <svg
              class="new-hbmsu-chevron"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <div class="new-hbmsu-dropdown">
            <a href="./partnerWithUs.html" class="new-hbmsu-dropdown-item">
              Upskilling and reskilling
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a href="./partnerWithUs.html" class="new-hbmsu-dropdown-item">
              Academic programs
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a href="./partnerWithUs.html" class="new-hbmsu-dropdown-item">
              Collaborative research
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a href="./partnerWithUs.html" class="new-hbmsu-dropdown-item">
              Grants and endowments
              <svg
                class="new-hbmsu-arrow-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </div>
      </nav>

      <div class="menu-expand-icon">
        <img
          src="./assets/icons/Expand.png"
          alt="expand menu"
          aria-hidden="true"
          class="menu-expand-img cursor-card"
        />
        <div class="d-flex justify-content-end">
          <img
            src="./assets/icons/expand-mobile-menu.svg"
            alt="mobile expand icon"
            aria-hidden="true"
            class="mobile-menu-expand-img cursor-card"
          />
        </div>
      </div>
    </div>
  </nav>
</header>
```

## Updates for carousel banner

- 1. changed className of pb-48 to hbmsu-p-40
     from `html <div class="d-flex text-white p-4 align-items-end position-relative hbmsu-linear-gradient-overlay h-650 pb-48">`
     to `html <div class="d-flex text-white align-items-end position-relative h-650 hbmsu-p-40">`
- 2. added new image and replaced the image src attribute for carousel banner

### Before :

```html
<section
  id="hbnsu-carousel-container"
  class="carousel slide"
  data-bs-ride="carousel"
  data-bs-interval="3000"
  aria-label="Homepage banners"
  aria-roledescription="carousel"
>
  <div class="carousel-inner">
    <div
      class="carousel-item active"
      id="carousel-slide-0"
      role="group"
      aria-roledescription="slide"
      aria-label="Slide 1 of 2: Accredited, online, and built for lifelong learners."
    >
      <div
        class="d-flex text-white p-4 align-items-end position-relative hbmsu-linear-gradient-overlay h-650 pb-48"
      >
        <img
          src="./assets/images/ed-solution-bg.png"
          class="hbmsu-zIndex-zero w-100 h-100 object-cover top-0 start-0 absolute"
          alt="Banner background: abstract educational theme"
        />
        <div
          class="col-6 col-lg-8 col-sm-12 col-12 d-flex flex-column gap-2 hbmsu-zIndex-1"
        >
          <!-- other tag here -->
        </div>
      </div>
    </div>

    <div
      class="carousel-item"
      id="carousel-slide-1"
      role="group"
      aria-roledescription="slide"
      aria-label="Slide 2 of 2: Explore our latest promotional video."
    >
      <div
        class="d-flex text-white p-4 align-items-end position-relative hbmsu-linear-gradient-overlay h-650 pb-48"
      >
        <!-- other tag here -->
      </div>
    </div>
  </div>
</section>
```

### After :

```html
<section
  id="hbnsu-carousel-container"
  class="carousel slide"
  data-bs-ride="carousel"
  data-bs-interval="3000"
  aria-label="Homepage banners"
  aria-roledescription="carousel"
>
  <div class="carousel-inner">
    <div
      class="carousel-item active"
      id="carousel-slide-0"
      role="group"
      aria-roledescription="slide"
      aria-label="Slide 1 of 2: Accredited, online, and built for lifelong learners."
    >
      <div
        class="d-flex text-white align-items-end position-relative h-650 hbmsu-p-40"
      >
        <img
          src="./assets/images/new-home-banner.png"
          class="hbmsu-zIndex-zero w-100 h-100 object-cover top-0 start-0 absolute"
          alt="Banner background: abstract educational theme"
        />
        <div
          class="col-6 col-lg-8 col-sm-12 col-12 d-flex flex-column gap-2 hbmsu-zIndex-1"
        >
          <!-- other tag here -->
        </div>
      </div>
    </div>

    <div
      class="carousel-item"
      id="carousel-slide-1"
      role="group"
      aria-roledescription="slide"
      aria-label="Slide 2 of 2: Explore our latest promotional video."
    >
      <div
        class="d-flex text-white align-items-end position-relative h-650 hbmsu-p-40"
      >
        <!-- other tag here -->
      </div>
    </div>
  </div>
</section>
```

## Changes in CSS file

### created a new css file called menu.css under css folder and add it to all pages head tag

### default.css file

- Added this line of code to default.css file

```css
.carousel-control-next,
.carousel-control-prev {
  width: 6% !important;
}

.min-width-max-content {
  min-width: -moz-max-content;
  min-width: -webkit-max-content;
  min-width: max-content;
}

.hbmus-bg-secondary-update {
  background: #0046a4;
  background: radial-gradient(
      100% 50% at 100% 100%,
      #449938 0%,
      rgba(68, 153, 56, 0.5) 50%,
      rgba(255, 255, 255, 0) 100%
    ), radial-gradient(
      100% 50% at 0% 100%,
      #1b0c69 0%,
      rgba(27, 12, 105, 0.5) 50%,
      rgba(255, 255, 255, 0) 100%
    ), linear-gradient(180deg, rgba(255, 255, 255, 0) 50%, rgba(
          27,
          12,
          105,
          0.5
        ) 70%, #1b0c69 100%);
  background-color: #0046a4;
}
.HBMSU-small-heading {
  display: block;
  background: linear-gradient(
    90deg,
    #0748ff 0%,
    #f7422e 29.81%,
    #f0b900 54.81%,
    #0748ff 100%
  );
  height: 8px;
  width: 100%;
}

.hbmsu-bg-primary-updated {
  background: #0046a4;
  background: radial-gradient(
      100% 50% at 0% 99.99%,
      #bf2c92 0%,
      rgba(191, 44, 146, 0.5) 50%,
      rgba(255, 255, 255, 0) 100%
    ), radial-gradient(
      100% 50% at 100% 99.99%,
      #1b0c69 0%,
      rgba(27, 12, 105, 0.5) 50%,
      rgba(255, 255, 255, 0) 100%
    ), linear-gradient(180deg, rgba(0, 0, 0, 0) 49.99%, rgba(14, 6, 53, 0.5) 69.99%, #1b0c69
        100%);
  background-color: #0046a4;
}

.hbmsu-bg-primary-footer {
  background: #0052a5; /* Fallback color */
  background: radial-gradient(
      100% 50% at 100% 100%,
      #bf2c92 0%,
      rgba(191, 44, 146, 0.5) 50%,
      rgba(255, 255, 255, 0) 100%
    ), linear-gradient(180deg, rgba(0, 0, 0, 0) 49.99%, rgba(14, 6, 53, 0.5) 69.99%, #1b0c69
        100%);
  background-color: #0052a5; /* Force blue background */
}
```

- removed this code in default.css file ( the css code was removed instead of the classNames on the html tags to avoid lots of html structural changes )

```css
html[dir="rtl"] .hbmsu-linear-gradient-overlay {
  /* deleted code here */
}

.hbmsu-linear-gradient-overlay {
  /* deleted code here */
}

.hbmsu-linear-gradient-overlay-secondary {
  /* deleted code here */
}
```

### custom-css-effect.css file

- added these lines of code

```css
.callToActionBg_Hbmsu_Glance {
  background: url(../assets/images/HBMSUataglancebanner.png) lightgray 50% /
    cover no-repeat;
}

.callToActionBg_Our_Schools {
  background: url(../assets/images/BusinessMainBanner.png) lightgray 50% / cover
    no-repeat;
}

@media (max-width: 781px) {
  /* other code goes here */
  html[dir="ltr"] #mobile-menu {
    direction: ltr;
  }
  html[dir="rtl"] #mobile-menu {
    direction: rtl;
  }
  .cursor {
    cursor: none !important;
    display: none !important;
  }
}
```

- edited this line of code

```css
.callToActionBg {
  background: url(../assets/images/glance-banner.png) lightgray 50% / cover
    no-repeat;
}

/* RTL: rotate gradient to start from bottom right */
html[dir="rtl"] .callToActionBg {
  background: url(../assets/images/glance-banner.png) lightgray 50% / cover
    no-repeat;
}

html[dir="rtl"] .end-0 {
  right: 0 !important;
  /* right: auto !important; */
}

.cursor {
  position: fixed;
  width: 1.875rem;
  height: 1.875rem;
  border-radius: 50%;
  background-color: #afefe3;
  pointer-events: none;
  transform: translate(-100%, -100%); /* Added this line  */
  transition: width 0.3s, height 0.3s, background-color 0.3s;
  z-index: 9999;
  mix-blend-mode: difference;
}
```

## Changes in index.js file

- 1. Added these line of code for the new nav menu

```js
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
```

- 2. Edited the Language Icon Toggle code section

## Before:

```js
// ___________ LANGUAGE ICON TOGGLE __________
// DETECT THE LANGUAGE FROM LOCAL STORAGE AND SET THE HTML ATTRIBUTES ACCORDINGLY

const savedLang = localStorage.getItem("hbmsu_selectedLanguage");
if (savedLang) {
  const isArabic = savedLang !== "English";
  $("html").attr("dir", isArabic ? "rtl" : "ltr");
  $("html").attr("lang", isArabic ? "ar" : "en");
  $("#rotate-in-arabic").toggleClass("rotate-in-arabic", isArabic);
  $('[data-rotate="arabic"]').toggleClass("rotate-in-arabic", isArabic);
  callApiContent(isArabic ? "ar" : "en");
  $("#languageDropdown").find("span").text(savedLang);

  const savedFlag = localStorage.getItem("selectedFlag");
  if (savedFlag) {
    $("#languageDropdown").find("img").attr("src", savedFlag);
  }
}
```

## After:

```js
// ___________ LANGUAGE ICON TOGGLE __________
// DETECT THE LANGUAGE FROM LOCAL STORAGE AND SET THE HTML ATTRIBUTES ACCORDINGLY

const savedLang = localStorage.getItem("hbmsu_selectedLanguage");
if (!savedLang) {
  $(".hbmsu-newest-nav").addClass("justify-content-end");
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
  $(".side-menu-close-div").attr("dir", isArabic ? "ltr" : "ltr");
  $("#close-menu").css("justify-content", isArabic ? "flex-start" : "flex-end");
  $(".hbmsu-newest-nav").addClass(
    isArabic ? "justify-content-start" : "justify-content-end"
  );
  $(".hbmsu-newest-nav svg.new-hbmsu-arrow-icon").css(
    "transform",
    isArabic ? "rotate(180deg)" : "rotate(0deg)"
  );

  const savedFlag = localStorage.getItem("selectedFlag");
  if (savedFlag) {
    $("#languageDropdown").find("img").attr("src", savedFlag);
  }
}
```

### Removed mosaic image component, replaced with regular Banner image on the following file's banner images

- All courses Page
- Event Page
- Event Detail Page
- Grants and Award
- Job page
- Job detail page
- Media page
- Media detail page
- General news page
- New details page
- Publication and Journal
- Schools page

### HTML STRUCTURAL CHANGES PER PAGES

## Index.html page

- updated css class from hbmsu-bg-primary to hbmsu-bg-primary-updated in Academic program, Graduate Studies card

## Before

```html
<div class="hbmsu-bg-primary d-flex flex-column flex-one"></div>
```

## After

```html
<div class="hbmsu-bg-primary-updated d-flex flex-column flex-one"></div>
```

- updated css class from hbmsu-bg-primary to hbmus-bg-secondary-update in The News section, upcoming event card

## Before

```html
<!-- Upcoming Event Section -->
<aside
  class="col-12 col-lg-3 mt-4 mt-lg-0 p-0"
  aria-labelledby="upcoming-event-heading"
>
  <article
    class="event-card hbmsu-bg-primary h-100 d-flex flex-column p-4 justify-content-between hbmsu-gap-40"
  >
    <!-- content here -->
  </article>
</aside>
```

## After

```html
<!-- Upcoming Event Section -->
<aside
  class="col-12 col-lg-3 mt-4 mt-lg-0 p-0"
  aria-labelledby="upcoming-event-heading"
>
  <article
    class="event-card hbmus-bg-secondary-update h-100 d-flex flex-column p-4 justify-content-between hbmsu-gap-40"
  >
    <!-- content here -->
  </article>
</aside>
```

- Added gradient HBMSU-small-heading rectangle to text paragraph component
  on homepage

## Before

```html
<h2
  id="welcome-heading"
  class="section-title text-black-50 text-uppercase lh-base hbmsu-fs-16 hbmsu-fw-600 m-0 p-0"
>
  Welcome to HBMSU
</h2>
```

## After

```html
<div id="welcome-heading" class="d-flex gap-4  align-items-center ">
  <h2
    class="section-title text-black-50 text-uppercase lh-base hbmsu-fs-16 hbmsu-fw-600 m-0 p-0 d-flex gap-4  align-items-center min-width-max-content "
  >
    Welcome to HBMSU
  </h2>
  <div class="HBMSU-small-heading"></div>
</div>
```

- updated css class from hbmsu-bg-primary to hbmsu-bg-primary-footer in Footer Section

## Before

```html
<footer class="text-white p-lg-5 p-3 hbmsu-bg-primary" role="contentinfo">
  <!-- Content Here -->
</footer>
```

## After

```html
<footer
  class="text-white p-lg-5 p-3 hbmsu-bg-primary-footer"
  role="contentinfo"
>
  <!-- Content Here -->
</footer>
```

- replaced all occurances of Enroll Now to Learn More across all files
Exceptions:
  programDetails.html file
  courseDetail.html file


### Grants and Endowments_L Html file

- replaced research award cards with their right images

## Before

```html
<section
  class="hbmsu-h-500 d-flex text-white p-4 align-items-end position-relative hbmsu-linear-gradient-overlay mb-4"
  id="hero-section"
  role="banner"
  aria-labelledby="hero-title"
>
  <img
    src="./assets/images/ed-solution-bg.png"
    class="hero-background-image hbmsu-zIndex-zero"
    alt="Grants and endowments background"
  />
  <div
    class="col-6 col-lg-6 col-sm-12 col-12 d-flex flex-column gap-3 hbmsu-zIndex-1"
  >
    <h1 class="fw-normal hbmsu-fs-36" id="hero-title">Grants & Endowments</h1>
    <p class="fw-medium hbmsu-fs-14">
      Loremm ipsumm dolorm sitm amet,m consecteturm adipiscingm elit,m sedm dom
      eiusmodm temporm incididuntm utm labom
    </p>
  </div>
</section>

<section
  class="grants-grid-section row p-4 display-none-on-mobile gx-4 gy-4"
  id="grants-desktop-section"
  role="list"
  aria-label="Available grants and awards"
>
  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-1"
    role="listitem"
    aria-labelledby="grant-desktop-1-title"
  >
    <div class="hbmsu-bg-gray d-flex flex-column gap-4">
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white"
          id="grant-desktop-1-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-2"
    role="listitem"
    aria-labelledby="grant-desktop-2-title"
  >
    <div class="hbmsu-bg-gray d-flex flex-column gap-4">
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white"
          id="grant-desktop-2-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-3"
    role="listitem"
    aria-labelledby="grant-desktop-3-title"
  >
    <div class="hbmsu-bg-gray d-flex flex-column gap-4">
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white"
          id="grant-desktop-3-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-4"
    role="listitem"
    aria-labelledby="grant-desktop-4-title"
  >
    <div class="hbmsu-bg-gray d-flex flex-column gap-4">
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white"
          id="grant-desktop-4-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article class="col-lg-3 col-sm-12 col-12 d-flex flex-column" role="listitem">
    <div class="hbmsu-bg-gray d-flex flex-column gap-4">
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
        >
          Individual Research Award
        </div>
        <h2 class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white">
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-6"
    role="listitem"
    aria-labelledby="grant-desktop-6-title"
  >
    <div class="hbmsu-bg-gray d-flex flex-column gap-4">
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white"
          id="grant-desktop-6-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-7"
    role="listitem"
    aria-labelledby="grant-desktop-7-title"
  >
    <div class="hbmsu-bg-gray d-flex flex-column gap-4">
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white"
          id="grant-desktop-7-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-8"
    role="listitem"
    aria-labelledby="grant-desktop-8-title"
  >
    <div class="hbmsu-bg-gray d-flex flex-column gap-4">
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white"
          id="grant-desktop-8-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article class="col-lg-3 col-sm-12 col-12 d-flex flex-column" role="listitem">
    <div class="hbmsu-bg-gray d-flex flex-column gap-4">
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2 class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white">
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>
</section>

<!-- MOBILE VIEW -->
<section
  class="mobile-grants-carousel owl-container display-none-on-desktop px-4 pb-4"
  id="grants-mobile-section"
  aria-label="Grants mobile view"
>
  <div
    class="owl-carousel owl-theme"
    id="in-the-news-carousel-three"
    role="list"
    aria-label="Grants carousel for mobile devices"
  >
    <article
      class="mobile-grant-card col-lg-4 col-sm-12 col-12 hbmsu-bg-gray"
      id="grant-mobile-1"
      role="listitem"
      aria-labelledby="grant-mobile-1-title"
    >
      <div class="hbmsu-bg-gray d-flex flex-column gap-4">
        <div
          class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
        >
          <div
            class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
            role="button"
            aria-label="Individual Research Award category"
          >
            Individual Research Award
          </div>
          <h2
            class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white"
            id="grant-mobile-1-title"
          >
            Yoshio Kondo Research Prize: People and Organizational Culture
            Perspective
          </h2>
        </div>
      </div>
      <a
        href="./Grants_Detail.html"
        referrerpolicy="noopener"
        class="text-decoration-none"
        aria-label="Learn more about Yoshio Kondo Research Prize"
      >
        <button
          type="button"
          class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
        >
          <span
            class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
            >Learn More</span
          >
          <img
            src="./assets/icons/right-arrow-blue.svg"
            data-rotate="arabic"
            alt="Arrow icon"
            class="hbmsu-w-16 hbmsu-h-16 arrow-icon"
            aria-hidden="true"
          />
        </button>
      </a>
    </article>

    <article
      class="mobile-grant-card col-lg-4 col-sm-12 col-12 hbmsu-bg-gray"
      id="grant-mobile-2"
      role="listitem"
      aria-labelledby="grant-mobile-2-title"
    >
      <div class="hbmsu-bg-gray d-flex flex-column gap-4">
        <div
          class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
        >
          <div
            class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary"
            role="button"
            aria-label="Individual Research Award category"
          >
            Individual Research Award
          </div>
          <h2
            class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white"
            id="grant-mobile-2-title"
          >
            Yoshio Kondo Research Prize: People and Organizational Culture
            Perspective
          </h2>
        </div>
      </div>
      <a
        href="./Grants_Detail.html"
        referrerpolicy="noopener"
        class="text-decoration-none"
        aria-label="Learn more about Yoshio Kondo Research Prize"
      >
        <button
          type="button"
          class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
        >
          <span
            class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
            >Learn More</span
          >
          <img
            src="./assets/icons/right-arrow-blue.svg"
            data-rotate="arabic"
            alt="Arrow icon"
            class="hbmsu-w-16 hbmsu-h-16 arrow-icon"
            aria-hidden="true"
          />
        </button>
      </a>
    </article>
  </div>
</section>
```

## After

```html
<section
  class="hbmsu-h-500 d-flex text-white p-4 align-items-end position-relative hbmsu-linear-gradient-overlay mb-4"
  id="hero-section"
  role="banner"
  aria-labelledby="hero-title"
>
  <img
    src="./assets/images/GrantsandAwards/Grants Awards.png"
    class="hero-background-image hbmsu-zIndex-zero"
    alt="Grants and endowments background"
  />
  <div
    class="col-6 col-lg-6 col-sm-12 col-12 d-flex flex-column gap-3 hbmsu-zIndex-1"
  >
    <h1 class="fw-normal hbmsu-fs-36" id="hero-title">Grants & Endowments</h1>
    <p class="fw-medium hbmsu-fs-14">
      Loremm ipsumm dolorm sitm amet,m consecteturm adipiscingm elit,m sedm dom
      eiusmodm temporm incididuntm utm labom
    </p>
  </div>
</section>

<section
  class="grants-grid-section row p-4 display-none-on-mobile gx-4 gy-4"
  id="grants-desktop-section"
  role="list"
  aria-label="Available grants and awards"
>
  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column "
    id="grant-desktop-1"
    role="listitem"
    aria-labelledby="grant-desktop-1-title"
  >
    <div
      class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden"
    >
      <img
        src="./assets/images/GrantsandAwards/Conti research Prize for Systems Thinking and Organizational Capability.png"
        class="absolute w-100 h-100 object-cover "
      />
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1  hbmsu-zIndex-1 "
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1"
          id="grant-desktop-1-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-2"
    role="listitem"
    aria-labelledby="grant-desktop-2-title"
  >
    <div
      class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
    >
      <img
        src="./assets/images/GrantsandAwards/Feigenbaum Leadership Excellence Awards.png"
        class="absolute w-100 h-100 object-cover "
      />
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1    "
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1  "
          id="grant-desktop-2-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-3"
    role="listitem"
    aria-labelledby="grant-desktop-3-title"
  >
    <div
      class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
    >
      <img
        src="./assets/images/GrantsandAwards/Harrington Best TQM Thesis.png"
        class="absolute w-100 h-100 object-cover "
      />
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1    "
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1  "
          id="grant-desktop-3-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-4"
    role="listitem"
    aria-labelledby="grant-desktop-4-title"
  >
    <div
      class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
    >
      <img
        src="./assets/images/GrantsandAwards/HBMSU e-Learning Excellence Awards.png"
        class="absolute w-100 h-100 object-cover "
      />
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1    "
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1  "
          id="grant-desktop-4-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article class="col-lg-3 col-sm-12 col-12 d-flex flex-column" role="listitem">
    <div
      class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
    >
      <img
        src="./assets/images/GrantsandAwards/Kano Medal_ Excellence Catalyst.png"
        class="absolute w-100 h-100 object-cover "
      />
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1 "
        >
          Individual Research Award
        </div>
        <h2 class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1 ">
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-6"
    role="listitem"
    aria-labelledby="grant-desktop-6-title"
  >
    <div
      class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
    >
      <img
        src="./assets/images/GrantsandAwards/Masie e-Learning Research Grant.png"
        class="absolute w-100 h-100 object-cover "
      />
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1    "
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1  "
          id="grant-desktop-6-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-7"
    role="listitem"
    aria-labelledby="grant-desktop-7-title"
  >
    <div
      class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
    >
      <img
        src="./assets/images/GrantsandAwards/Parasuraman Service Excellence Prize.png"
        class="absolute w-100 h-100 object-cover "
      />
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1    "
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1  "
          id="grant-desktop-7-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article
    class="col-lg-3 col-sm-12 col-12 d-flex flex-column"
    id="grant-desktop-8"
    role="listitem"
    aria-labelledby="grant-desktop-8-title"
  >
    <div
      class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
    >
      <img
        src="./assets/images/GrantsandAwards/The El Baz Award for Excellence in Organizational Sustainability.png"
        class="absolute w-100 h-100 object-cover "
      />
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1    "
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2
          class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1  "
          id="grant-desktop-8-title"
        >
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>

  <article class="col-lg-3 col-sm-12 col-12 d-flex flex-column" role="listitem">
    <div
      class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
    >
      <img
        src="./assets/images/GrantsandAwards/Yoshio Kondo Research Prize_ People and Organizational Culture Perspective.png"
        class="absolute w-100 h-100 object-cover "
      />
      <div
        class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
      >
        <div
          class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1    "
          role="button"
          aria-label="Individual Research Award category"
        >
          Individual Research Award
        </div>
        <h2 class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1 ">
          Yoshio Kondo Research Prize: People and Organizational Culture
          Perspective
        </h2>
      </div>
    </div>
    <a
      href="./Grants_Detail.html"
      referrerpolicy="noopener"
      class="text-decoration-none"
      aria-label="Learn more about Yoshio Kondo Research Prize"
    >
      <button
        type="button"
        class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
      >
        <span class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
          >Learn More</span
        >
        <i
          class="bi bi-arrow-right  hbmsu-font-primary-blue "
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </button>
    </a>
  </article>
</section>

<!-- MOBILE VIEW -->
<section
  class="mobile-grants-carousel owl-container display-none-on-desktop px-4 pb-4"
  id="grants-mobile-section"
  aria-label="Grants mobile view"
>
  <div
    class="owl-carousel owl-theme"
    id="in-the-news-carousel-three"
    role="list"
    aria-label="Grants carousel for mobile devices"
  >
    <article
      class="mobile-grant-card col-lg-4 col-sm-12 col-12 hbmsu-bg-gray"
      id="grant-mobile-1"
      role="listitem"
      aria-labelledby="grant-mobile-1-title"
    >
      <div
        class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
      >
        <img
          src="./assets/images/GrantsandAwards/Conti research Prize for Systems Thinking and Organizational Capability.png"
          class="absolute w-100 h-100 object-cover "
        />
        <div
          class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
        >
          <div
            class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1    "
            role="button"
            aria-label="Individual Research Award category"
          >
            Individual Research Award
          </div>
          <h2
            class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1  "
            id="grant-mobile-1-title"
          >
            Yoshio Kondo Research Prize: People and Organizational Culture
            Perspective
          </h2>
        </div>
      </div>
      <a
        href="./Grants_Detail.html"
        referrerpolicy="noopener"
        class="text-decoration-none"
        aria-label="Learn more about Yoshio Kondo Research Prize"
      >
        <button
          type="button"
          class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
        >
          <span
            class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
            >Learn More</span
          >
          <img
            src="./assets/icons/right-arrow-blue.svg"
            data-rotate="arabic"
            alt="Arrow icon"
            class="hbmsu-w-16 hbmsu-h-16 arrow-icon"
            aria-hidden="true"
          />
        </button>
      </a>
    </article>

    <article
      class="mobile-grant-card col-lg-4 col-sm-12 col-12 hbmsu-bg-gray"
      id="grant-mobile-2"
      role="listitem"
      aria-labelledby="grant-mobile-2-title"
    >
      <div
        class="hbmsu-bg-gray d-flex flex-column gap-4 position-relative overflow-hidden "
      >
        <img
          src="./assets/images/GrantsandAwards/Feigenbaum Leadership Excellence Awards.png"
          class="absolute w-100 h-100 object-cover "
        />
        <div
          class="grant-card-content w-100 p-0 d-flex flex-column justify-content-between cursor-card hbmsu-h-330 hbmsu-bg-light-gray hbmsu-image-animation hbmsu-linear-gradient-overlay-secondary p-3"
        >
          <div
            class="grant-tag rounded-pill course-tag prof-bgColor max-content hbmsu-fs-14 btn btn-lg bg-white fw-medium rounded-0 hbmsu-font-primary hbmsu-zIndex-1    "
            role="button"
            aria-label="Individual Research Award category"
          >
            Individual Research Award
          </div>
          <h2
            class="p-0 m-0 hbmsu-fs-20 hbmsu-fw-600 text-white hbmsu-zIndex-1  "
            id="grant-mobile-2-title"
          >
            Yoshio Kondo Research Prize: People and Organizational Culture
            Perspective
          </h2>
        </div>
      </div>
      <a
        href="./Grants_Detail.html"
        referrerpolicy="noopener"
        class="text-decoration-none"
        aria-label="Learn more about Yoshio Kondo Research Prize"
      >
        <button
          type="button"
          class="grant-learn-more-btn px-4 w-100 hbmsu-h-3 border-0 d-flex align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3"
        >
          <span
            class="hbmsu-font-primary-blue fw-bold hbmsu-fs-14 hbmsu-zIndex-5"
            >Learn More</span
          >
          <img
            src="./assets/icons/right-arrow-blue.svg"
            data-rotate="arabic"
            alt="Arrow icon"
            class="hbmsu-w-16 hbmsu-h-16 arrow-icon"
            aria-hidden="true"
          />
        </button>
      </a>
    </article>
  </div>
</section>
```
