## Structural & Layout Updates

---

### FOOTER SECTION :

Here's what was changed:

### Before :

```html
<!-- Contact Information -->
<section class="contact-info pb-5 pt-5">
  <h2 class="visually-hidden">Contact Information</h2>
  <div class="row gap-5">
    <div class="col-5 col-lg-5 col-sm-12 col-12">
      <address class="d-flex flex-column align-items-start mb-0">
        <div>Dubai Academic City,</div>
        <div>P.O.Box 71400, Dubai, UAE</div>
      </address>
    </div>
    <div class="col-5 col-lg-5 col-sm-12 col-12">
      <div class="contact-details ">
        <div>
          <a
            href="tel:+971800333000"
            class="text-white text-decoration-none force-ltr"
          >
            800 333 000 (Toll Free UAE)
          </a>
        </div>
        <div>
          <a
            href="mailto:learn@hbmsu.ac.ae"
            class="text-white text-decoration-none"
          >
            learn@hbmsu.ac.ae
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
```

### After

```html
<!-- Contact Information -->
<section class="contact-info pb-5 pt-5">
  <h2 class="visually-hidden">Contact Information</h2>
  <div class="row gap-5">
    <div class="col-3 col-lg-3 col-sm-12 col-12">
      <address class="d-flex flex-column align-items-start mb-0">
        <div>Dubai Academic City,</div>
        <div>P.O.Box 71400, Dubai, UAE</div>
      </address>
    </div>
    <div class="col-3 col-lg-3 col-sm-12 col-12">
      <address class="d-flex flex-column align-items-start mb-0">
        <div>800 333 000 (Toll Free UAE)</div>
        <div>009714 424 1111 (International)</div>
        <div>
          <a
            href="mailto:learn@hbmsu.ac.ae"
            class="text-white text-decoration-none"
          >
            learn@hbmsu.ac.ae
          </a>
        </div>
      </address>
    </div>
    <div class="col-3 col-lg-3 col-sm-12 col-12">
      <div class="contact-details ">
        <div>
          <a
            href="tel:+971800333000"
            class="text-white text-decoration-none force-ltr"
          >
            <strong> Mon - Thu: </strong> 8:00 AM - 5:00 PM
          </a>
        </div>
        <div>
          <a
            href="mailto:learn@hbmsu.ac.ae"
            class="text-white text-decoration-none"
          >
            <strong> Friday: </strong> 8:00 AM - 12:00 PM
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
```

### HEADER SIDE BAR SECTION :

Here's what was changed:

### Before :

```html
<div id="menu-container" class="d-none sidebar-menu">
  <div
    class="sidebar position-fixed top-0 end-0 text-white overflow-auto h-100 hbmsu-bg-primary d-flex flex-column hbmsu-w-400"
  >
    <div class="side-menu-close-div hbmsu-border-bottom p-4 hbmsu-pb-40">
      <span
        class="close-btn d-flex align-items-center justify-content-end gap-3 cursor-card"
      >
        CLOSE
        <img
          src="./assets/icons/close.svg"
          alt="Image Icon"
          aria-hidden="true"
        />
      </span>
    </div>

    <div class="d-flex justify-content-between flex-column flex-one">
      <div class="menu-container">
        <div
          class="d-flex flex-column text-white p-4 gap-2 hbmsu-border-bottom "
        >
          <h5 class="fw-medium hbmsu-fs-16">CAREERS</h5>
          <a
            href="./WorkingatHBMSU.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Working at HBMSU</a
          >
          <a
            href="./JobOpenings.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Job Openings</a
          >
        </div>

        <div
          class="d-flex flex-column text-white p-4 gap-2  hbmsu-border-bottom"
        >
          <h5 class="fw-medium  hbmsu-fs-16">NEWS</h5>
          <a
            href="./GeneralNews.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >General News</a
          >
          <a
            href="./Media.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Media</a
          >
          <a
            href="./Events.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Events</a
          >
        </div>

        <div
          class="d-flex flex-column text-white p-4 gap-2  hbmsu-border-bottom"
        >
          <h5 class="fw-medium  hbmsu-fs-16">USEFUL LINKS</h5>
          <a
            href="./Alumni.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Alumni</a
          >
          <a
            href="#"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Staff Portal</a
          >
        </div>
      </div>

      <div class="d-flex gap-3 p-4">
        <a class="cursor-card">
          <i
            class="fa-brands fa-linkedin-in hbmsu-fs-32 text-white"
            aria-hidden="true"
          ></i>
        </a>
        <a class="cursor-card">
          <i
            class="fa-brands fa-square-facebook hbmsu-fs-32 text-white"
            aria-hidden="true"
          ></i>
        </a>
        <a class="cursor-card">
          <i
            class="fa-brands fa-x-twitter hbmsu-fs-32 text-white"
            aria-hidden="true"
          ></i>
        </a>
        <a class="cursor-card">
          <i
            class="fa-brands fa-youtube hbmsu-fs-32 text-white"
            aria-hidden="true"
          ></i>
        </a>
      </div>
    </div>
  </div>
</div>
```

### After

```html
<div id="menu-container" class="d-none sidebar-menu">
  <div
    class="sidebar position-fixed top-0 end-0 text-white overflow-auto h-100 hbmsu-bg-primary d-flex flex-column hbmsu-w-400"
  >
    <div class="side-menu-close-div hbmsu-border-bottom p-4 hbmsu-pb-40">
      <span
        class="close-btn d-flex align-items-center justify-content-end gap-3 cursor-card"
      >
        <img
          src="./assets/icons/close.svg"
          alt="Image Icon"
          aria-hidden="true"
        />
      </span>
    </div>

    <div class="d-flex justify-content-between flex-column flex-one">
      <div class="menu-container">
        <div
          class="d-flex flex-column text-white p-4 gap-2 hbmsu-border-bottom "
        >
          <h5 class="fw-medium hbmsu-fs-16 custom-side-bar-menu">CAREERS</h5>
          <a
            href="./WorkingatHBMSU.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Working at HBMSU</a
          >
          <a
            href="./JobOpenings.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Job Openings</a
          >
        </div>

        <div
          class="d-flex flex-column text-white p-4 gap-2  hbmsu-border-bottom"
        >
          <h5 class="fw-medium  hbmsu-fs-16 custom-side-bar-menu">NEWS</h5>
          <a
            href="./GeneralNews.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >General News</a
          >
          <a
            href="./Media.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Media</a
          >
          <a
            href="./Events.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Events</a
          >
        </div>

        <div
          class="d-flex flex-column text-white p-4 gap-2  hbmsu-border-bottom"
        >
          <h5 class="fw-medium  hbmsu-fs-16 custom-side-bar-menu">
            USEFUL LINKS
          </h5>
          <a
            href="./Alumni.html"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Alumni</a
          >
          <a
            href="#"
            class="text-decoration-none text-white hbmsu-fs-20 fw-medium cursor-card"
            >Staff Portal</a
          >
        </div>
      </div>

      <div class="d-flex gap-3 p-4">
        <a class="cursor-card">
          <i
            class="fa-brands fa-linkedin-in hbmsu-fs-32 text-white"
            aria-hidden="true"
          ></i>
        </a>
        <a class="cursor-card">
          <i
            class="fa-brands fa-square-facebook hbmsu-fs-32 text-white"
            aria-hidden="true"
          ></i>
        </a>
        <a class="cursor-card">
          <i
            class="fa-brands fa-x-twitter hbmsu-fs-32 text-white"
            aria-hidden="true"
          ></i>
        </a>
        <a class="cursor-card">
          <i
            class="fa-brands fa-youtube hbmsu-fs-32 text-white"
            aria-hidden="true"
          ></i>
        </a>
      </div>
    </div>
  </div>
</div>
```

### UPDATED TUITIONS AND FEE HTML FILE

Here's what was changed:

## Before

```html
<!-- Professional Studies Table -->
<div
  class="col-lg-12 col-sm-12 col-12 d-flex flex-column gap-4 display-none-on-mobile"
  data-category="all"
  aria-label="Professional Studies"
>
  <div class="container-fluid p-0">
    <header class="row m-0 text-white hbmsu-border-bottom" role="rowgroup">
      <div class="col-4 p-3 fw-bold text-uppercase text-black">Program</div>
      <div class="col-4 p-3 fw-bold text-uppercase text-black ">
        Credit Hours
      </div>
      <div class="col-4 p-3 fw-bold text-uppercase text-black ">
        Total Program Fees (2025-2026)
      </div>
    </header>
    <div class="accordion-section">
      <div
        class="accordion-content bg-white"
        role="region"
        aria-labelledby="professional-studies-table"
      >
        <!-- Each row below is a "row" of a table -->
        <div class="row m-0 course-row hbmsu-border-bottom" role="row">
          <div
            class="col-4 px-3 py-4 hbmsu-fs-14 text-black fw-medium d-flex align-items-center "
            role="cell"
          >
            Master of Education in Learning Design and Technology
          </div>
          <div
            class="col-4 px-3 py-4 hbmsu-fs-14 text-black fw-medium d-flex align-items-center"
            role="cell"
          >
            3
          </div>
          <div
            class="col-4 px-3 py-4 hbmsu-fs-14 text-black fw-medium d-flex align-items-center"
            role="cell"
          >
            AED 55,000
          </div>
        </div>
        <!-- Repeat rows as needed (kept as in original) -->
        <div class="row m-0 course-row hbmsu-border-bottom" role="row">
          <div
            class="col-4 px-3 py-4 hbmsu-fs-14 text-black fw-medium d-flex align-items-center "
            role="cell"
          >
            Master of Education in Learning Design and Technology
          </div>
          <div
            class="col-4 px-3 py-4 hbmsu-fs-14 text-black fw-medium d-flex align-items-center"
            role="cell"
          >
            3
          </div>
          <div
            class="col-4 px-3 py-4 hbmsu-fs-14 text-black fw-medium d-flex align-items-center"
            role="cell"
          >
            AED 55,000
          </div>
        </div>
        <!-- ... -->
        <div class="row m-0 course-row hbmsu-border-bottom" role="row">
          <div
            class="col-4 px-3 py-4 hbmsu-fs-14 text-black fw-medium d-flex align-items-center "
            role="cell"
          >
            Master of Education in Learning Design and Technology
          </div>
          <div
            class="col-4 px-3 py-4 hbmsu-fs-14 text-black fw-medium d-flex align-items-center"
            role="cell"
          >
            3
          </div>
          <div
            class="col-4 px-3 py-4 hbmsu-fs-14 text-black fw-medium d-flex align-items-center"
            role="cell"
          >
            AED 55,000
          </div>
        </div>
        <!-- ... -->
      </div>
    </div>
  </div>
</div>
```

## After

```html
<table
  class="table table"
  role="table"
  aria-labelledby="professional-studies-table"
>
  <thead>
    <tr class="text-white hbmsu-border-bottom">
      <th class="p-3 fw-bold text-uppercase text-white bg-primary ">Program</th>
      <th class="p-3 fw-bold text-uppercase text-white bg-primary ">
        Credit Hours
      </th>
      <th
        class="p-3 fw-bold text-uppercase text-white bg-primary display-none-on-mobile "
      >
        <span class="custom-table-style text-white">Core Courses</span><br />
        <span> Tuition/CR Hour </span>
      </th>
      <th
        class="p-3 fw-bold text-uppercase text-white bg-primary  display-none-on-mobile "
      >
        <span class="custom-table-style text-white"> General Courses </span>
        <br />
        <span> Tuition/CR Hour </span>
      </th>
      <th class="p-3 fw-bold text-uppercase text-white bg-primary ">
        Total Fee
      </th>
    </tr>
  </thead>
  <tbody class="bg-white">
    <tr class="course-row hbmsu-border-bottom">
      <td class="px-3 py-4 hbmsu-fs-14 text-black fw-medium">
        Master of Education in Learning Design and Technology
      </td>
      <td class="px-3 py-4 hbmsu-fs-14 text-black fw-medium">3</td>
      <td
        class="px-3 py-4 hbmsu-fs-14 text-black fw-medium display-none-on-mobile"
      >
        1000
      </td>
      <td
        class="px-3 py-4 hbmsu-fs-14 text-black fw-medium display-none-on-mobile"
      >
        1000
      </td>
      <td class="px-3 py-4 hbmsu-fs-14 text-black fw-medium">AED 55,000</td>
    </tr>
    <tr class="course-row hbmsu-border-bottom">
      <td class="px-3 py-4 hbmsu-fs-14 text-black fw-medium">
        Master of Education in Learning Design and Technology
      </td>
      <td class="px-3 py-4 hbmsu-fs-14 text-black fw-medium">3</td>
      <td
        class="px-3 py-4 hbmsu-fs-14 text-black fw-medium display-none-on-mobile"
      >
        1000
      </td>
      <td
        class="px-3 py-4 hbmsu-fs-14 text-black fw-medium display-none-on-mobile"
      >
        1000
      </td>
      <td class="px-3 py-4 hbmsu-fs-14 text-black fw-medium">AED 55,000</td>
    </tr>
    <tr class="course-row hbmsu-border-bottom">
      <td class="px-3 py-4 hbmsu-fs-14 text-black fw-medium">
        Master of Education in Learning Design and Technology
      </td>
      <td class="px-3 py-4 hbmsu-fs-14 text-black fw-medium">3</td>
      <td
        class="px-3 py-4 hbmsu-fs-14 text-black fw-medium display-none-on-mobile"
      >
        -
      </td>
      <td
        class="px-3 py-4 hbmsu-fs-14 text-black fw-medium display-none-on-mobile"
      >
        -
      </td>
      <td class="px-3 py-4 hbmsu-fs-14 text-black fw-medium">AED 55,000</td>
    </tr>
  </tbody>
</table>
```

### UPDATE OUR SCHOOL BUSINESS PAGE ( MEET THE FACULTY SECTION )

what was changed ?

# BEFORE

```html
<article
  class="flex-one hbmsu-linear-gradient-primary-prof p-0 d-flex gap-4 flex-column"
>
  ....
</article>
```

# AFTER

```html
<article
  class="flex-one hbmsu-linear-gradient-primary-prof p-0 d-flex gap-4 flex-column"
  clickable="facultyDetail"
>
  ......
</article>
```

### UPDATE NEWS DETAIL PAGE

what was changed ?

# BEFORE

```html
<section class="d-flex justify-content-center align-items-center pt-5 p-3">
  <div
    class="d-flex flex-column justify-content-center hbmsu-w-760 gap-4 align-items-center "
  >
    <img
      src="./assets/images/H.E.Mattar Al Tayer.png"
      alt="News Image"
      class="hbmsu-w-400 hbmsu-h-330 object-cover"
    />
    <p class="hbmsu-font-primary-transparent-75 fw-medium m-0 hbmsu-fs-14">
      <i>
        Commissioner General for Infrastructure, Urban Planning and Well-Being
        Pillar and the Director General, Chairman of the Board of Executive
        Directors of the Roads and Transport Authority (RTA).
      </i>
    </p>
  </div>
</section>
```

# AFTER

```html
<section class="d-flex justify-content-center align-items-center pt-5 p-3">
  <div
    class="d-flex flex-column justify-content-center hbmsu-w-760 gap-4 align-items-center "
  >
    <img
      src="./assets/images/H.E.Mattar Al Tayer.png"
      alt="News Image"
      class="object-cover"
    />
    <p class="hbmsu-font-primary-transparent-75 fw-medium m-0 hbmsu-fs-14">
      <i>
        Commissioner General for Infrastructure, Urban Planning and Well-Being
        Pillar and the Director General, Chairman of the Board of Executive
        Directors of the Roads and Transport Authority (RTA).
      </i>
    </p>
  </div>
</section>
```

### UPDATED MOBILE VIEW FOR SCHOOL PAGE SECTION ON THE HOME PAGE

what was changed ?

# BEFORE

```html
<article class="item" role="listitem">
  <div class="pe-0 d-flex flex-column gap-4">
    <div class="hbmsu-h-13 bg-white w-100 p-0 hbmsu-image-animation">
      <img
        alt="School of Business & Quality Management Image"
        aria-hidden="true"
        class="h-100 object-cover"
        src="./assets/images/fine-man.png"
      />
    </div>
    <div class="d-flex flex-column gap-2">
      <span class="hbmsu-font-dark-gray hbmsu-fs-12 hbmsu-fw-600">
        School of Business & Quality Management
      </span>
      <h3 class="hbmsu-font-primary-transparent-75 m-0 p-0 hbmsu-fw-600">
        Excellence and Innovation in Business Education
      </h3>
    </div>
  </div>
</article>
```

# AFTER

```html
<article class="item" role="listitem">
  <!-- ADDED LINKS -->
  <article
    href="./our_school_business.html"
    aria-label="Learn more about School of Business & Quality Management"
    class="d-flex flex-column gap-2 text-decoration-none"
  >
    <div class="pe-0 d-flex flex-column gap-4">
      <div class="hbmsu-h-13 bg-white w-100 p-0 hbmsu-image-animation">
        <img
          alt="School of Business & Quality Management Image"
          aria-hidden="true"
          class="h-100 object-cover"
          src="./assets/images/fine-man.png"
        />
      </div>
      <div class="d-flex flex-column gap-2">
        <span class="hbmsu-font-dark-gray hbmsu-fs-12 hbmsu-fw-600">
          School of Business & Quality Management
        </span>
        <h3 class="hbmsu-font-primary-transparent-75 m-0 p-0 hbmsu-fw-600">
          Excellence and Innovation in Business Education
        </h3>
      </div>
    </div>
  </a>
</article>
```

### UPDATED TESTIMONIAL PAGE COMPONENT

What changed? converted quote section to carousel

# Before

```html
<!-- Featured Graduate Testimonial -->
<section
  class="default-top-m-section"
  aria-labelledby="featured-testimonial-title"
>
  <h2 id="featured-testimonial-title" class="visually-hidden">
    Featured Graduate Testimonial
  </h2>
  <div
    class="scroll-section d-flex justify-content-center flex-column align-items-center"
  >
    <div class="hbmsu-w-760">
      <figure class="row gap-lg-5 gap-4 hbmsu-p-40 hbmsu-box-shadow m-0">
        <div
          class="col-12 col-md-2 rounded-pill d-flex justify-content-center align-items-center overflow-hidden hbmsu-w-120 hbmsu-h-120"
        >
          <img
            src="assets/images/vision-persons/student.png"
            alt="Muammar Khalad Al Katheeri, HBMSU Graduate"
            class="round-image-vip h-100 object-cover"
          />
        </div>
        <div class="col-12 col-md-1">
          <img
            src="assets/images/vision-persons/Quote.svg"
            alt=""
            class="quote-icon"
            role="presentation"
          />
        </div>
        <div class="col-12 col-md-7 d-flex flex-column gap-4">
          <blockquote class="hbmsu-font-dark-gray">
            Studying my Masters in Innovation and Change Management has helped
            me develop my innovation and analytical skills that focuses on tech
            localization and creating strategic alliances with government
            entities.
          </blockquote>
          <figcaption class="row">
            <div class="col-12 text-left">
              <cite class="fw-bold hbmsu-font-dark-gray m-0 font-style-normal"
                >Muammar Khalad Al Katheeri</cite
              >
              <div class="hbmsu-font-dark-gray">
                Master of Science in Innovation and Change Management
              </div>
            </div>
          </figcaption>
        </div>
      </figure>
    </div>
  </div>
</section>
```

## After

```html
  <!-- Featured Graduate Testimonial -->
    <section class="default-top-m-section justify-content-center align-items-center d-flex hbmsu-px-20"
      aria-labelledby="featured-testimonial-title">
      <h2 id="featured-testimonial-title" class="visually-hidden">Featured Graduate Testimonial</h2>
      <div class="owl-container hbmsu-w-760 w-100-mobile">
        <div class="owl-carousel owl-theme" id="quotationCarousel" role="region" aria-label="Alumni stories carousel">

          <div class="scroll-section d-flex justify-content-center flex-column align-items-center">
            <div class="hbmsu-w-760">
              <figure class="row gap-lg-5 gap-4 hbmsu-p-40 hbmsu-box-shadow m-0">
                <div
                  class="col-12 col-md-2 rounded-pill d-flex justify-content-center align-items-center overflow-hidden hbmsu-w-120 hbmsu-h-120">
                  <img src="assets/images/vision-persons/student.png" alt="Muammar Khalad Al Katheeri, HBMSU Graduate"
                    class="round-image-vip h-100 object-cover" />
                </div>
                <div class="col-12 col-md-1">
                  <img src="assets/images/vision-persons/Quote.svg" alt="" class="quote-icon" role="presentation" />
                </div>
                <div class="col-12 col-md-7 d-flex flex-column gap-4">
                  <blockquote class="hbmsu-font-dark-gray">
                    Studying my Masters in Innovation and Change Management has helped me develop my innovation and
                    analytical skills that focuses on tech localization and creating strategic alliances with government
                    entities.
                  </blockquote>
                  <figcaption class="row">
                    <div class="col-12 text-left">
                      <cite class="fw-bold hbmsu-font-dark-gray m-0 font-style-normal">Muammar Khalad Al Katheeri</cite>
                      <div class="hbmsu-font-dark-gray">Master of Science in Innovation and Change Management</div>
                    </div>
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
              </div>
          </section>

```

## Updates for css file

### Added This style to default.css file :

```css
.hbmsu-fs-16 {
  font-size: 20px;
}
.hbmsu-px-20 {
  padding: 0px 20px;
}
```

### Added This style to custom-css-effect.css file :

```css
.custom-table-style {
  text-align: center;
  font-family: Poppins;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
}

.custom-side-bar-menu {
  color: rgba(255, 255, 255, 0.7);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
  text-transform: uppercase;
}

.hbmsu-logo {
  width: 264px;
  height: 64px;
  scale: 1.3;
}
@media (max-width: 781px) {
  .hbmsu-logo {
    height: 48px;
    scale: 1;
  }
}
```

## Updates for index.js file

added this code

```js
handleOWLcarous("#videoCarousel", responsiveOwlCarouselVideoConfig);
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
```
