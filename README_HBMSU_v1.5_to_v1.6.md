# Consolidated Component-Based Change Log – V1.4 to V1.5

## Component: Leadership Page (leadership.html)

### Structural & Layout Updates

- **Updated:** HTML structure of the leadership article cards to remove unnecessary nesting and improve readability.
- **Removed:** `justify-content-between` class from the parent `<div>` to allow better control over spacing.
- **Added:** New class `hbmsu-w-31` to each `<article>` for consistent width styling across breakpoints.
- **Improved:** Responsive layout consistency for leadership items.

### Before:

```html
<div class="flex-wrap d-flex gap-4 justify-content-between" role="list">
  <article class="flex-one hbmsu-linear-gradient-light ...">...</article>
</div>
```

### After:

```html
<div class="flex-wrap d-flex gap-4" role="list">
  <article class="hbmsu-w-31 hbmsu-linear-gradient-light ...">...</article>
</div>
```

---

## Component: Styling (default.css)

### New Utility Class

- **Added:** `.hbmsu-w-31` class to style specific elements at 31% width.

```css
.hbmsu-w-31 {
  width: 31%;
}
```

---

## Component: Testimonials Page (Testimonial.html)

### ID Attributes Added

- **Updated:** Added IDs to specific DOM elements for dynamic data binding via JavaScript.

### Before:

```html
<strong class="hbmsu-font-dark-gray hbmsu-fs-16 fw-bold"
  >Ayesha Darwish Al Falais</strong
>
<p class="...">Master of Science in Organizational Excellence</p>
<p class="...">Fall 2014</p>
```

### After:

```html
<strong id="video-content-name" class="hbmsu-font-dark-gray hbmsu-fs-16 fw-bold"
  >Ayesha Darwish Al Falais</strong
>
<p id="video-content-course" class="...">
  Master of Science in Organizational Excellence
</p>
<p id="video-content-date" class="...">Fall 2014</p>
```

---

## Component: Testimonials Video Logic (videoPlayer.js)

### Enhancements for Content Display

- **Added:** `videoContent` array with metadata (name, course, date) to sync video with corresponding content.
- **Modified:** Previous/Next button handlers to dynamically update DOM content using jQuery `.text()` based on the `currentVideoIndex`.

### Code Snippet:

```js
const videoContent = [
  {
    name: "Ayesha Darwish Al Falais",
    course: "Master of Science in Organizational Excellence",
    date: "Fall 2014",
  },
  {
    name: "Doctor in Organizational Excellence 2",
    course: "PHD of Science in Organizational Excellence",
    date: "Fall 2015",
  },
  {
    name: "Bacherlor in Organizational Excellence 3",
    course: "BSC of Science in Organizational Excellence",
    date: "Fall 2025",
  },
];

$("#tst-nextButton").click(function () {
  currentVideoIndex = (currentVideoIndex + 1) % videoConfig.length;
  $("#video").attr("src", videoConfig[currentVideoIndex]);
  $("#video-content-name").text(videoContent[currentVideoIndex].name);
  $("#video-content-course").text(videoContent[currentVideoIndex].course);
  $("#video-content-date").text(videoContent[currentVideoIndex].date);
  $("#video")[0].load();
  $("#video")[0].play();
});

$("#tst-prevButton").click(function () {
  currentVideoIndex =
    (currentVideoIndex - 1 + videoConfig.length) % videoConfig.length;
  $("#video").attr("src", videoConfig[currentVideoIndex]);
  $("#video-content-name").text(videoContent[currentVideoIndex].name);
  $("#video-content-course").text(videoContent[currentVideoIndex].course);
  $("#video-content-date").text(videoContent[currentVideoIndex].date);
  $("#video")[0].load();
  $("#video")[0].play();
});
```

---

### MOST RECENT UPDATE 1/08/2025

# Consolidated Component-Based Change Log – V1.5 to V1.6

## Component: Carousel Video Logic (index.js)

### Owl Carousel Video Support

- **Added:** New responsive configuration for the video testimonial carousel.
- **Added:** Initialization for the video carousel using the new config.

#### Code Snippet:

```js
const responsiveOwlCarouselVideoConfig = {
  0: { items: 1 },
  576: { items: 1 },
  768: { items: 1 },
  992: { items: 1 },
};
handleOWLcarous("#videoCarousel", responsiveOwlCarouselVideoConfig);
```

---

## Component: Styling (custom-css-effect.css)

### Owl Carousel Navigation Positioning

- **Added:** Custom CSS to position the navigation arrows for video carousels on large screens.

#### Code Snippet:

```css
@media (min-width: 1100px) {
  html[dir="ltr"] #videoCarousel > .owl-nav {
    margin-top: -60px;
    position: absolute;
    right: 0;
  }
  html[dir="rtl"] #videoCarousel > .owl-nav {
    margin-top: -60px;
    position: absolute;
    left: 0;
  }
  html[dir="ltr"] #videoCarousel-two > .owl-nav {
    margin-top: -60px;
    position: absolute;
    right: 0;
  }
  html[dir="rtl"] #videoCarousel-two > .owl-nav {
    margin-top: -60px;
    position: absolute;
    left: 0;
  }
}
```

---

## Component: Testimonials Page (testimonials.html)

### Video Carousel Section

- **Added:** Video testimonial carousel with custom controls and responsive layout.
- **Added:** Carousel items for video testimonials, each with video, controls, and graduate info.
- **Added:** Section for alumni stories and carousel for alumni success stories.

#### HTML Snippet:

```html
<div class="owl-carousel owl-theme" id="videoCarousel">
  <!-- Video testimonial items go here -->
</div>
```
---

## Component: Partners Page (our_partners.html)

### Partners Gallery Section

- **Added:** Gallery section listing partner organizations with logos and categories.

#### HTML Snippet:

```html
<article class="custom-col col-md-4 col-sm-6 col-6" role="listitem">
  <div
    class="partner-card hbmsu-p-40 d-flex justify-content-center bg-white align-items-center rounded-2 text-center mb-3 hbmsu-h-185"
  >
    <img
      class="w-100 h-100 scale-down"
      src="./assets/icons/partners/Unesco.svg"
      alt="UNESCO logo"
    />
  </div>
  <h3
    class="text-center mb-4 partner-card-title hbmsu-fs-14 fw-medium"
    data-category="Government"
  >
    UNESCO
  </h3>
</article>
```

---

## Component: Why HBMSU Page (why_hbmsu.html)

### Section and Call-to-Action

- **Added:** New sections added.

#### HTML Snippet:

```html
<div id="accreditation-section" class="hbmsu-w-760">
  <div class="default-top-m-section"></div>
  <div class="d-flex flex-column gap-4 scroll-section">
    <h2
      id="memberships-title"
      class="section-title hbmsu-font-primary-transparent text-uppercase lh-base hbmsu-fs-16 hbmsu-fw-600 m-0 fade-text"
    >
      International Impact
    </h2>
    ......
  </div>
</div>
```

- **Removed:** removed reduntant section.

```html
<section
  class="section-container default-top-m-section justify-content-center align-items-center d-flex px-lg-4 px-3"
  id="Syllabus"
  aria-labelledby="partnerships-title"
>
  <div id="partnerships-section" class="hbmsu-w-760">
    <div class="d-flex flex-column gap-4 scroll-section">
      <h2
        id="partnerships-title"
        class="section-title hbmsu-font-primary-transparent text-uppercase lh-base hbmsu-fs-16 hbmsu-fw-600 m-0 fade-text"
      >
        International Partnerships
      </h2>
      <p class="fade-text text-black fw-normal m-0 lh-base m-0 hbmsu-fs-36">
        Partnered with global leaders in smart, open, and distance learning.
      </p>
      <p
        class="hbmsu-font-primary-transparent-75 fw-medium m-0 lh-base fade-text"
      >
        As the first accredited smart university in the Arab world, HBMSU has
        earned a reputation for excellence in digital and open education.
        Through strategic partnerships with over 30 leading institutions and
        global bodies—such as UNESCO, ICDE, and the Commonwealth of
        Learning—HBMSU plays a pivotal role in shaping the future of online
        learning worldwide. The university is also the coordinator of the
        Benchmarking Framework for Online, Open, Smart, and Technology-Enhanced
        Higher Education, reinforcing its global thought leadership. Accolades
        such as the UNESCO IITE Award and QS Reimagine Education Award further
        validate the impact and innovation of HBMSU's smart learning ecosystem.
      </p>

      <div class="owl-container">
        <div class="owl-carousel owl-theme" id="in-the-news-carousel-two">
          <div
            class="hbmsu-border flex-one hbmsu-h-120 p-lg-4 p-3 w-100-mobile overflow-hidden d-flex justify-content-center align-items-center"
          >
            <img
              src="./assets/icons/partners/part001.svg"
              alt="International partner logo"
              class="scale-down"
            />
          </div>
       ......
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

---

## Summary

- Introduced a dedicated video testimonial carousel with custom responsive settings and navigation positioning.
- Enhanced testimonials, partners, and why_hbmsu pages with new sections, improved layouts, and complete contact information in the footer.
- Updated CSS for better carousel navigation placement on large screens.
- Added call-to-action and partner gallery HTML code for
