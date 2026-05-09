## Structural & Layout Updates

## Updates for WorkingatHBMSU.html page ( Conmponent replacement )

### Before :

```html
  <div class="d-flex hbmsu-w-760 flex-column p-4 bg-white hbmsu-box-shadow">
        <h2 class="hbmsu-fs-16 fw-bold m-0 mb-4 hbmsu-font-primary-transparent-75 ">
          Join Our Associate (Part-Time) Faculty Community and Teach Online at HBMSU
        </h2>

        <div class="d-flex align-items-center flex-wrap gap-4">
          <div class="w-50 w-100-mobile h-58">
            <button type="button"
              class="hbmsu-btn-hover w-100 d-flex align-items-center px-4 justify-content-between fw-normal gap-3 border-0 hbmsu-search-btn h-100 hbmsu-bg-light-gray border-0 border-none hbmsu-border ">
              <span class="text-center fw-bold hbmsu-fs-14 lh-base hbmsu-font-primary hbmsu-zIndex-5 ">
                Sign Up Now
              </span>

              <i class="bi bi-arrow-right hbmsu-font-primary" aria-hidden="true" role="presentation"
                data-rotate="arabic"></i>
            </button>
          </div>
        </div>
      </div>
```

---

### After:

```html
    <section class="hbmsu-bg-primary-blue d-flex justify-content-between align-items-center p-4 flex-wrap gap-4 mt-4 "
      aria-labelledby="edtech-partner-cta-heading" role="region">
      <h2 id="edtech-partner-cta-heading" class="visually-hidden">
        Working with HBMSH Call to Action
      </h2>
      <p class="hbmsu-fs-20 hbmsu-fw-600 m-0 p-0 text-white" id="edtech-partner-cta-text">
        Join Our Associate (Part-Time) Faculty Community and Teach Online at HBMSU
      </p>
      <a href="./AdjunctFacultyCommunityForm.html"
        class="hbmsu-w-156 hbmsu-h-3 hbmsu-w-3 border-0 d-flex justify-content-center align-items-center bg-white hbmsu-course-icon-hover hbmsu-course-icon-hover-gray gap-3 text-decoration-none"
        type="button" aria-label="Enquire now about EdTech partnership opportunities">
        <span class="text-black fw-bold hbmsu-fs-14 hbmsu-zIndex-5">Enquire Now</span>
        <i class="bi bi-arrow-right text-black" aria-hidden="true" role="presentation" data-rotate="arabic"></i>
      </a>
    </section>
```


