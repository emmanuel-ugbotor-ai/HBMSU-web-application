## Component: Research Menu, Nav Menu Index Page (index.html)

### Structural & Layout Updates for MOBILE MENU

### Before :

```html
<li role="none" class="hbmsu-border-none">
  <a
    id="CenterofExcellenceTitle"
    href="#"
    role="menuitem"
    tabindex="-1"
    href="#"
    role="menuitem"
    tabindex="-1"
    aria-haspopup="true"
    aria-expanded="false"
    aria-controls="CenterofExcellence"
    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
  >
    Center of Excellence Community
    <img
      src="./assets/icons/chevron-right.svg"
      data-rotate="arabic"
      class="CenterofExImg"
      alt=""
      aria-hidden="true"
    />
  </a>

  <ul
    id="CenterofExcellence"
    role="menu"
    aria-label="Center of Excellence submenu"
    class="submenu d-none list-unstyled mt-2 ms-3"
    aria-labelledby="CenterofExcellenceTitle"
  >
    <li role="none">
      <a
        href="#"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Scientists & Researchers
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
    <li role="none">
      <a
        href="./Faculty_at_HBMSU_L.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Faculty & Researchers
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
    <li role="none">
      <a
        href="./EdTech_Companies_L.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Edtech companies
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
    <li role="none">
      <a
        href="./Higher_Education_Institutions_L.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Higher Education institutions
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
    <li role="none">
      <a
        href="./Think-Tanks_L.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Think-tanks
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
    <li role="none">
      <a
        href="./investment_fund.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Investment fund
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
  </ul>
</li>

<li role="none">
  <a
    href="./Publications_and_Journals_L.html"
    role="menuitem"
    tabindex="-1"
    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
  >
    Publications & Journals
    <i
      class="bi bi-arrow-right"
      aria-hidden="true"
      role="presentation"
      data-rotate="arabic"
    ></i>
  </a>
</li>

<li role="none">
  <a
    href="./Grants_and_Endowments_L.html"
    role="menuitem"
    tabindex="-1"
    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
  >
    Grants & Endowment
    <i
      class="bi bi-arrow-right"
      aria-hidden="true"
      role="presentation"
      data-rotate="arabic"
    ></i>
  </a>
</li>

<li role="none">
  <a
    href="./Ed-Tech_Solutions_L.html"
    role="menuitem"
    tabindex="-1"
    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
  >
    Edtech Solutions
    <i
      class="bi bi-arrow-right"
      aria-hidden="true"
      role="presentation"
      data-rotate="arabic"
    ></i>
  </a>
</li>

<li role="none">
  <a
    href="./HBMSUConference_L.html"
    role="menuitem"
    tabindex="-1"
    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
  >
    HBMSU Conference
    <i
      class="bi bi-arrow-right"
      aria-hidden="true"
      role="presentation"
      data-rotate="arabic"
    ></i>
  </a>
</li>
```

### After:

```html
<li role="none" class="hbmsu-border-none">
  <a
    id="CenterofExcellenceTitle"
    href="#"
    role="menuitem"
    tabindex="-1"
    href="#"
    role="menuitem"
    tabindex="-1"
    aria-haspopup="true"
    aria-expanded="false"
    aria-controls="CenterofExcellence"
    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
  >
    Center of Excellence in Smart Learning (CESL)
    <img
      src="./assets/icons/chevron-right.svg"
      data-rotate="arabic"
      class="CenterofExImg"
      alt=""
      aria-hidden="true"
    />
  </a>

  <ul
    id="CenterofExcellence"
    role="menu"
    aria-label="Center of Excellence submenu"
    class="submenu d-none list-unstyled mt-2 ms-3"
    aria-labelledby="mobile_nested_sub_menu_second_level"
  >
    <li role="none">
      <a
        id="mobile_nested_sub_menu_second_level"
        href="#"
        role="menuitem"
        tabindex="-1"
        href="#"
        role="menuitem"
        tabindex="-1"
        aria-haspopup="true"
        aria-expanded="false"
        aria-controls="CenterofExcellenceNested"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Center of Excellence in Smart Learning
        <img
          src="./assets/icons/chevron-right.svg"
          data-rotate="arabic"
          class="CenterofExImg"
          alt=""
          aria-hidden="true"
        />
      </a>

      <ul
        id="CenterofExcellenceNested"
        role="menu"
        aria-label="Center of Excellence submenu"
        class="submenu d-none list-unstyled mt-2 ms-3"
        aria-labelledby="CenterofExcellenceTitle_"
      >
        <li role="none">
          <a
            href="#"
            role="menuitem"
            tabindex="-1"
            class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
          >
            Scientists & Researchers
            <i
              class="bi bi-arrow-right"
              aria-hidden="true"
              role="presentation"
              data-rotate="arabic"
            ></i>
          </a>
        </li>

        <li role="none">
          <a
            href="./Faculty_at_HBMSU_L.html"
            role="menuitem"
            tabindex="-1"
            class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
          >
            Faculty & Researchers
            <i
              class="bi bi-arrow-right"
              aria-hidden="true"
              role="presentation"
              data-rotate="arabic"
            ></i>
          </a>
        </li>
        <li role="none">
          <a
            href="./EdTech_Companies_L.html"
            role="menuitem"
            tabindex="-1"
            class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
          >
            Edtech companies
            <i
              class="bi bi-arrow-right"
              aria-hidden="true"
              role="presentation"
              data-rotate="arabic"
            ></i>
          </a>
        </li>
        <li role="none">
          <a
            href="./Higher_Education_Institutions_L.html"
            role="menuitem"
            tabindex="-1"
            class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
          >
            Higher Education institutions
            <i
              class="bi bi-arrow-right"
              aria-hidden="true"
              role="presentation"
              data-rotate="arabic"
            ></i>
          </a>
        </li>
        <li role="none">
          <a
            href="./investment_fund.html"
            role="menuitem"
            tabindex="-1"
            class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
          >
            Investment fund
            <i
              class="bi bi-arrow-right"
              aria-hidden="true"
              role="presentation"
              data-rotate="arabic"
            ></i>
          </a>
        </li>
      </ul>
    </li>

    <li role="none">
      <a
        href="./Faculty_at_HBMSU_L.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Faculty & Researchers
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
    <li role="none">
      <a
        href="./EdTech_Companies_L.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Edtech companies
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
    <li role="none">
      <a
        href="./Higher_Education_Institutions_L.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Higher Education institutions
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
    <li role="none">
      <a
        href="./Think-Tanks_L.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Think-tanks
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
    <li role="none">
      <a
        href="./investment_fund.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Investment fund
        <i
          class="bi bi-arrow-right"
          aria-hidden="true"
          role="presentation"
          data-rotate="arabic"
        ></i>
      </a>
    </li>
  </ul>
</li>
```

---

### Structural & Layout Updates for DESKTOP MENU

### Before:

````html
<li class="nav-item dropdown-mega">
  <a
    class="nav-link d-flex align-items-center gap-2 hbmsu-fs-14 hbmsu-font-primary fw-medium "
    href="#"
    data-menu="research"
  >
    Research
    <i class="bi bi-chevron-down dropdown-arrow"></i>
  </a>
  <div class="mega-menu" id="research-menu">
    <div class="mega-menu-content max-width-content">
      <div class="mega-menu-column">
        <h6 class="hbmsu-fs-16 fw-medium hbmsu-font-dark-gray">Research</h6>
        <ul class="mega-menu-list">
          <li
            class="trigger-center-excellence py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
          >
            <span
              class="d-flex align-items-center justify-content-between w-100"
            >
              <a
                href="#"
                class="text-black hbmsu-fs-22 fw-medium p-0  text-decoration-none"
              >
                Center of Excellence Community
              </a>
              <i
                class="bi bi-chevron-right"
                data-rotate="arabic"
                aria-hidden="true"
              ></i>
            </span>
            <div
              class="mega-menu-column mega-menu-nested-panel mega-menu-content-padding-left "
            >
              <h6 class="hbmsu-fs-16 fw-medium hbmsu-font-dark-gray ">
                Center of Excellence Community
              </h6>

              <ul class="mega-menu-list">
                <li
                  class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                >
                  <a
                    href="#"
                    class="text-black hbmsu-fs-22 fw-medium p-0 text-decoration-none"
                  >
                    Scientists & Researchers
                  </a>
                  <i
                    class="bi bi-arrow-right"
                    data-rotate="arabic"
                    aria-hidden="true"
                  ></i>
                </li>
                <li
                  class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                >
                  <a
                    href="./Faculty_at_HBMSU_L.html"
                    class="text-black hbmsu-fs-22 fw-medium p-0 text-decoration-none"
                  >
                    Faculty & Researchers
                  </a>
                  <i
                    class="bi bi-arrow-right"
                    data-rotate="arabic"
                    aria-hidden="true"
                  ></i>
                </li>
                <li
                  class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                >
                  <a
                    href="./EdTech_Companies_L.html"
                    class="text-black hbmsu-fs-22 fw-medium p-0 text-decoration-none"
                  >
                    Edtech companies
                  </a>
                  <i
                    class="bi bi-arrow-right"
                    data-rotate="arabic"
                    aria-hidden="true"
                  ></i>
                </li>
                <li
                  class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                >
                  <a
                    href="./Higher_Education_Institutions_L.html"
                    class="text-black hbmsu-fs-22 fw-medium p-0  text-decoration-none"
                  >
                    Higher Education institutions
                  </a>
                  <i
                    class="bi bi-arrow-right"
                    data-rotate="arabic"
                    aria-hidden="true"
                  ></i>
                </li>
                <li
                  class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                >
                  <a
                    href="./Think-Tanks_L.html"
                    class="text-black hbmsu-fs-22 fw-medium p-0  text-decoration-none"
                    >Think-tanks</a
                  >
                  <i
                    class="bi bi-arrow-right"
                    data-rotate="arabic"
                    aria-hidden="true"
                  ></i>
                </li>
                <li
                  class="py-3  d-flex justify-content-between align-items-center cursor-card"
                >
                  <a
                    href="./investment_fund.html"
                    class="text-black hbmsu-fs-22 fw-medium p-0  text-decoration-none"
                    >Investment fund</a
                  >
                  <i
                    class="bi bi-arrow-right"
                    data-rotate="arabic"
                    aria-hidden="true"
                  ></i>
                </li>
              </ul>
            </div>
          </li>
          ```
        </ul>
      </div>
    </div>
  </div>
</li>
````

### After:

```html
<li class="nav-item dropdown-mega">
  <a
    class="nav-link d-flex align-items-center gap-2 hbmsu-fs-14 hbmsu-font-primary fw-medium "
    href="#"
    data-menu="research"
  >
    Research
    <i class="bi bi-chevron-down dropdown-arrow"></i>
  </a>
  <div class="mega-menu" id="research-menu">
    <div class="mega-menu-content max-width-content">
      <div class="mega-menu-column mega-menu-column-nested">
        <h6 class="hbmsu-fs-16 fw-medium hbmsu-font-dark-gray">Research</h6>
        <ul class="mega-menu-list">
          <li
            class="trigger-center-excellence py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
          >
            <span
              class="d-flex align-items-center justify-content-between w-100"
            >
              <a
                href="#"
                class="text-black hbmsu-fs-22 fw-medium p-0  text-decoration-none"
              >
                Center of Excellence in Smart Learning (CESL)
              </a>
              <i
                class="bi bi-chevron-right"
                data-rotate="arabic"
                aria-hidden="true"
              ></i>
            </span>
            <div
              class="mega-menu-column mega-menu-nested-panel mega-menu-content-padding-left mega-menu-column-nested"
            >
              <h6 class="hbmsu-fs-16 fw-medium hbmsu-font-dark-gray ">
                Center of Excellence in Smart Learning
              </h6>

              <ul class="mega-menu-list">
                <li
                  class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                >
                  <span
                    class="d-flex align-items-center justify-content-between w-100"
                  >
                    <a
                      href="#"
                      class="text-black hbmsu-fs-22 fw-medium p-0  text-decoration-none"
                    >
                      Center of Excellence Community
                    </a>
                    <i
                      class="bi bi-chevron-right"
                      data-rotate="arabic"
                      aria-hidden="true"
                    ></i>
                  </span>
                  <div
                    class="mega-menu-column mega-menu-nested-panel mega-menu-content-padding-left hbmsu-nested-left-60 mega-menu-column-nested "
                  >
                    <h6 class="hbmsu-fs-16 fw-medium hbmsu-font-dark-gray ">
                      Center of Excellence Community
                    </h6>

                    <ul class="mega-menu-list">
                      <li
                        class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                      >
                        <a
                          href="./Faculty_at_HBMSU_L.html"
                          class="text-black hbmsu-fs-22 fw-medium p-0 text-decoration-none"
                        >
                          Scientists and Researchers
                        </a>
                        <i
                          class="bi bi-arrow-right"
                          data-rotate="arabic"
                          aria-hidden="true"
                        ></i>
                      </li>

                      <li
                        class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                      >
                        <a
                          href="./Faculty_at_HBMSU_L.html"
                          class="text-black hbmsu-fs-22 fw-medium p-0 text-decoration-none"
                        >
                          Faculty & Researchers
                        </a>
                        <i
                          class="bi bi-arrow-right"
                          data-rotate="arabic"
                          aria-hidden="true"
                        ></i>
                      </li>

                      <li
                        class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                      >
                        <a
                          href="./EdTech_Companies_L.html"
                          class="text-black hbmsu-fs-22 fw-medium p-0 text-decoration-none"
                        >
                          Edtech companies
                        </a>
                        <i
                          class="bi bi-arrow-right"
                          data-rotate="arabic"
                          aria-hidden="true"
                        ></i>
                      </li>

                      <li
                        class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                      >
                        <a
                          href="./Higher_Education_Institutions_L.html"
                          class="text-black hbmsu-fs-22 fw-medium p-0  text-decoration-none"
                        >
                          Higher Education institutions
                        </a>
                        <i
                          class="bi bi-arrow-right"
                          data-rotate="arabic"
                          aria-hidden="true"
                        ></i>
                      </li>

                      <li
                        class="py-3 border-bottom border-light-subtle d-flex justify-content-between align-items-center cursor-card"
                      >
                        <a
                          href="./Think-Tanks_L.html"
                          class="text-black hbmsu-fs-22 fw-medium p-0  text-decoration-none"
                          >Think-tanks</a
                        >
                        <i
                          class="bi bi-arrow-right"
                          data-rotate="arabic"
                          aria-hidden="true"
                        ></i>
                      </li>

                      <li
                        class="py-3  d-flex justify-content-between align-items-center cursor-card"
                      >
                        <a
                          href="./investment_fund.html"
                          class="text-black hbmsu-fs-22 fw-medium p-0  text-decoration-none"
                        >
                          Investment fund</a
                        >
                        <i
                          class="bi bi-arrow-right"
                          data-rotate="arabic"
                          aria-hidden="true"
                        ></i>
                      </li>
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</li>
```
