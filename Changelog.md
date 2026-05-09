# Consolidated Component-Based Change Log

### MOST RECENT UPDATE 1/08/2025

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

## Component: Testimonials Video Logic (videoPlayer.js)

### Reverted Changes
- **Reverted:** The previous update for dynamic video content and carousel logic was rolled back. The file now uses the original video switching and mute/unmute logic.

#### Code Snippet (Reverted):
```js
// Configuration object for video sources
const videoConfig = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://www.w3schools.com/html/mov_cbb.mp4",
];

let currentVideoIndex = 0; // Track the current video index

$(document).ready(function () {
  // Handle click on the "Next" button
  $("#tst-nextButton").click(function () {
    currentVideoIndex = (currentVideoIndex + 1) % videoConfig.length; // Increment index and loop back
    $("#video").attr("src", videoConfig[currentVideoIndex]); // Update video source
    $("#video")[0].load(); // Reload the video
    $("#video")[0].play(); // Autoplay the video
  });

  // Handle click on the "Previous" button
  $("#tst-prevButton").click(function () {
    currentVideoIndex =
      (currentVideoIndex - 1 + videoConfig.length) % videoConfig.length; // Decrement index and loop back
    $("#video").attr("src", videoConfig[currentVideoIndex]); // Update video source
    $("#video")[0].load(); // Reload the video
    $("#video")[0].play(); // Autoplay the video
  });

  const video = $("#video");
  const muteBtn = $("#muteBtn");

  // Mute/Unmute functionality
  muteBtn.on("click", function () {
    if (video.prop("muted")) {
      video.prop("muted", false);
      muteBtn.removeClass("muted").text("Mute"); // Update button state
    } else {
      video.prop("muted", true);
      muteBtn.addClass("muted").text("Unmute"); // Update button state
    }
  });
});
```

## Summary

- Introduced a dedicated video testimonial carousel with custom responsive settings and navigation positioning.
- Enhanced testimonials, partners, and why_hbmsu pages with new sections, improved layouts, and complete contact information in the footer.
- Updated CSS for better carousel navigation placement on large screens.
- Added call-to-action and partner gallery HTML code for our_partners.
- Rolled back changes for videoPlayer.js file
