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

### After:

```html
<li
  class="border-bottom p-0 fw-bold fs-6 chervon-mobile-menu position-relative"
  role="none"
>
  <button
    class="d-flex justify-content-between align-items-center text-white text-decoration-none bg-transparent border-0 w-100 p-4 "
    role="menuitem"
    aria-haspopup="true"
    aria-expanded="false"
    aria-controls="ResearchSubMenuMobileItems"
    id="research-menu-btn"
    tabindex="0"
  >
    <span>Research</span>
    <i
      class="bi bi-chevron-right chervon-mobile-menu"
      data-text="Research"
      data-rotate="arabic"
      aria-hidden="true"
    ></i>
  </button>

  <ul
    id="ResearchSubMenuMobileItems"
    class="submenu d-none list-unstyled mt-2"
    role="menu"
    aria-label="Research submenu"
    aria-labelledby="research-menu-btn"
  >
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
      </ul>
    </li>
    <li role="none">
      <a
        href="./Publications_and_Journals_L.html"
        role="menuitem"
        tabindex="-1"
        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3"
      >
        Publications and Journals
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
        Grants and Endowment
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
        href="./investment_fund.html"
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
  </ul>
</li>
```
