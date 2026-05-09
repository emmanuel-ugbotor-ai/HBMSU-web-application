## Structural & Layout Updates

## Updates for Mega Menu

### Before :

```html
<div
  class="hbmsu-bg-gray d-flex justify-content-between align-items-center  py-lg-3 py-2 px-lg-4 px-2"
>
  <!-- PRIMARY MENU -->

  <nav
    class="d-flex justify-content-between align-items-center w-100"
    aria-label="Main toolbar"
  >
    <div
      class="d-flex align-items-center gap-2 p-2 hbmsu-dropdown bg-white hbmsu-w-8"
    >
      <div class="dropdown w-100">
        <button
          class="btn border-0 d-flex align-items-center gap-2 w-100 justify-content-between p-0"
          type="button"
          id="languageDropdown"
          data-bs-toggle="dropdown"
          aria-expanded="false"
          aria-haspopup="listbox"
          aria-label="Select language"
        >
          <span id="current-language-label">English</span>
          <img
            src="./assets/icons/En.png"
            alt="English Flag Icon"
            class="h-auto"
            aria-hidden="true"
          />
        </button>
        <ul
          class="dropdown-menu dropdown-menu-languageDropdown"
          aria-labelledby="languageDropdown"
          role="listbox"
        >
          <li>
            <a
              class="dropdown-item dropdown-item-custom d-flex align-items-center justify-content-between gap-2 hbmsu-language-icon-hover"
              href="#"
              data-value="en"
              role="option"
              aria-selected="true"
              aria-label="Switch to English"
            >
              <span class="hbmsu-english-font">English</span>
              <img
                src="./assets/icons/En.png"
                alt="English Flag Icon"
                class="h-auto"
                aria-hidden="true"
              />
            </a>
          </li>
          <li>
            <a
              class="dropdown-item dropdown-item-custom d-flex align-items-center justify-content-between gap-2 hbmsu-language-icon-hover"
              href="#"
              data-value="ar"
              role="option"
              aria-selected="false"
              aria-label="التبديل للعربية"
            >
              <span class="hbmsu-arabic-font">العربي</span>
              <img
                src="./assets/icons/Ar.png"
                alt="Arabic Flag Icon"
                class="h-auto"
                aria-hidden="true"
              />
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div
      class="d-flex gap-lg-4 gap-2 align-items-center justify-content-center"
      role="group"
      aria-label="Toolbar actions"
    >
      <div id="search-bar">
        <button
          type="button"
          class="gap-3 border-0 bg-transparent hbmsu-hover-effect d-flex align-items-center text-uppercase ls-1 fs-7 position-relative transition-color p-0"
          aria-label="Open search"
        >
          <span
            class="hbmsu-fs-12 hbmsu-font-primary fw-normal hbmsu-letter-spacing-xs"
            >Search</span
          >
          <img
            src="./assets/icons/search.svg"
            alt="Search Icon"
            aria-hidden="true"
          />
        </button>
      </div>

      <div>
        <button
          type="button"
          class="gap-3 border-0 bg-transparent hbmsu-hover-effect d-flex align-items-center text-uppercase ls-1 fs-7 position-relative transition-color p-0"
          aria-label="Get in touch"
        >
          <span
            class="hbmsu-fs-12 hbmsu-font-primary fw-normal hbmsu-letter-spacing-xs"
            >Get in Touch</span
          >
          <img
            src="./assets/icons/contact.svg"
            alt="Get in touch icon"
            aria-hidden="true"
            class="hbmsu-w-24 hbmsu-h-24"
          />
        </button>
      </div>

      <div>
        <button
          type="button"
          class="gap-3 border-0 bg-transparent hbmsu-hover-effect d-flex align-items-center text-uppercase ls-1 fs-7 position-relative transition-color p-0"
          aria-label="Learner login"
        >
          <span
            class="hbmsu-fs-12 hbmsu-font-primary fw-normal hbmsu-letter-spacing-xs"
            >Learner Login</span
          >
          <img
            src="./assets/icons/login.svg"
            alt="Login Icon"
            aria-hidden="true"
          />
        </button>
      </div>

      <div class="display-none-on-mobile hbmsu-fs-14 ">
        <button
          type="button"
          class="apply-now-btn px-4 py-2 border border-danger border-1 fw-bold cursor-pointer hbmsu-fs-14 hbmsu-font-primary"
          aria-label="Apply now"
        >
          Apply Now
        </button>
      </div>
    </div>
  </nav>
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
          Schools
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
          <a href="./our_school_business.html" class="new-hbmsu-dropdown-item">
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
          <a href="./our_school_business.html" class="new-hbmsu-dropdown-item">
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
          <a href="./our_school_business.html" class="new-hbmsu-dropdown-item">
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
          <a href="./Tuitions_and_Fees_L.html" class="new-hbmsu-dropdown-item">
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
```

---

### After:

```html
<div
  class="hbmsu-bg-lighter-blue d-flex justify-content-between align-items-center  py-lg-3 py-2 px-lg-4 px-2 h-72"
>
  <!-- PRIMARY MENU -->

  <nav
    class="d-flex justify-content-between align-items-center w-100"
    aria-label="Main toolbar"
  >
    <div class="logo-sub-header ">
      <a
        href="./index.html"
        rel="noreferrer"
        class="d-flex align-items-center logo-wrapper"
      >
        <img
          src="assets/icons/logotransparent.svg"
          alt="Hamdan Bin Mohammed Smart University Logo"
          aria-hidden="true"
          class="hbmsu-logo"
        />
      </a>
    </div>

    <div
      class="d-flex gap-lg-4 gap-2 align-items-center justify-content-center"
      role="group"
      aria-label="Toolbar actions"
    >
      <div
        class="d-flex align-items-center gap-2 p-2 hbmsu-dropdown bg-white hbmsu-w-128"
      >
        <div class="dropdown w-100">
          <button
            class="btn border-0 d-flex align-items-center gap-2 w-100 justify-content-between p-0"
            type="button"
            id="languageDropdown"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            aria-haspopup="listbox"
            aria-label="Select language"
          >
            <span id="current-language-label">English</span>
            <img
              src="./assets/icons/En.png"
              alt="English Flag Icon"
              class="h-auto"
              aria-hidden="true"
            />
          </button>
          <ul
            class="dropdown-menu dropdown-menu-languageDropdown"
            aria-labelledby="languageDropdown"
            role="listbox"
          >
            <li>
              <a
                class="dropdown-item dropdown-item-custom d-flex align-items-center justify-content-between gap-2 hbmsu-language-icon-hover"
                href="#"
                data-value="en"
                role="option"
                aria-selected="true"
                aria-label="Switch to English"
              >
                <span class="hbmsu-english-font">English</span>
                <img
                  src="./assets/icons/En.png"
                  alt="English Flag Icon"
                  class="h-auto"
                  aria-hidden="true"
                />
              </a>
            </li>
            <li>
              <a
                class="dropdown-item dropdown-item-custom d-flex align-items-center justify-content-between gap-2 hbmsu-language-icon-hover"
                href="#"
                data-value="ar"
                role="option"
                aria-selected="false"
                aria-label="التبديل للعربية"
              >
                <span class="hbmsu-arabic-font">العربي</span>
                <img
                  src="./assets/icons/Ar.png"
                  alt="Arabic Flag Icon"
                  class="h-auto"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="display-none-on-mobile hbmsu-fs-14 ">
        <button
          type="button"
          class="apply-now-btn px-4 py-2 border border-danger border-1 fw-bold cursor-pointer hbmsu-fs-14 hbmsu-font-primary"
          aria-label="Apply now"
        >
          Learner Login
        </button>
      </div>
    </div>
  </nav>

  <!-- SECONDARY MENU -->

  <nav class="navbar navbar-expand-lg main-nav p-lg-3 p-2 h-96">
    <div
      class="collapse navbar-collapse d-flex justify-content-between align-items-center gap-4"
      id="navbarNav"
    >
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
            Schools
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

      <div class="d-flex gap-4 justify-content-between flex-one ">
        <div class="d-flex gap-4 align-items-center justify-content-center">
          <div id="search-bar">
            <button
              type="button"
              class="gap-3 border-0 bg-transparent hbmsu-hover-effect d-flex align-items-center text-uppercase ls-1 fs-7 position-relative transition-color p-0 max-content"
              aria-label="Open search"
            >
              <span
                class="hbmsu-fs-12 hbmsu-font-primary fw-normal hbmsu-letter-spacing-xs"
                >Search</span
              >
              <img
                src="./assets/icons/search.svg"
                alt="Search Icon"
                aria-hidden="true"
              />
            </button>
          </div>

          <div>
            <button
              type="button"
              class="gap-3 border-0 bg-transparent hbmsu-hover-effect d-flex align-items-center text-uppercase ls-1 fs-7 position-relative transition-color p-0 max-content"
              aria-label="Get in touch"
            >
              <span
                class="hbmsu-fs-12 hbmsu-font-primary fw-normal hbmsu-letter-spacing-xs"
                >Get in Touch</span
              >
              <img
                src="./assets/icons/contact.svg"
                alt="Get in touch icon"
                aria-hidden="true"
                class="hbmsu-w-24 hbmsu-h-24"
              />
            </button>
          </div>

          <div>
            <button
              type="button"
              class="gap-3 border-0 bg-transparent hbmsu-hover-effect d-flex align-items-center text-uppercase ls-1 fs-7 position-relative transition-color p-0 max-content"
              aria-label="Learner login"
            >
              <span
                class="hbmsu-fs-12 hbmsu-font-primary fw-normal hbmsu-letter-spacing-xs"
              >
                Apply Now
              </span>
              <img
                src="./assets/icons/login.svg"
                alt="Login Icon"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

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
    </div>
  </nav>
</div>
```

### Before :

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
    isArabic ? "justify-content-start" : "justify-content-end",
  );
  $(".hbmsu-newest-nav svg.new-hbmsu-arrow-icon").css(
    "transform",
    isArabic ? "rotate(180deg)" : "rotate(0deg)",
  );

  const savedFlag = localStorage.getItem("selectedFlag");
  if (savedFlag) {
    $("#languageDropdown").find("img").attr("src", savedFlag);
  }
}
```

### After :

```js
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
  $("#close-menu").css("justify-content", isArabic ? "flex-start" : "flex-end");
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
```
