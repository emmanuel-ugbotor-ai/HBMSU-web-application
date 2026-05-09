**_HBMSU Mega Menu – Guide to Creating Deeply Nested Menus ( DESKTOP VIEW) _**

This document explains how to structure multi-level nested mega menus in the HBMSU navigation, following the same structure as the "Research" section.
You can use this method to nest any number of submenus for other sections like "About", "School", etc.

**Structure Overview**

The mega menu is built using nested ```<ul> and <li>``` elements inside .mega-menu containers.

Each level-1 menu item (li.nav-item) holds a .mega-menu with a .mega-menu-content container.

Each level-2 item can optionally contain another .mega-menu-column (for nesting).

This structure can be repeated indefinitely.

Example: Two-Level Nested Menu (About)

Here’s a simplified example of how to turn the About menu into a deeply nested structure:

**1️⃣ Base Menu Item**

```
<li class="nav-item dropdown-mega">
  <a class="nav-link" href="#" data-menu="about">About</a>
  <div class="mega-menu" id="about-menu">
    <div class="mega-menu-content">
      <div class="mega-menu-column">
        <h6>About</h6>
        <ul class="mega-menu-list">
          <li class="cursor-card trigger-sub-about">
            <span>
              <a href="#">Leadership</a>
              <i class="bi bi-chevron-right"></i>
            </span>
            <!-- BEGIN Nested Level 2 -->
            <div class="mega-menu-column mega-menu-nested-panel">
              <h6>Leadership</h6>
              <ul class="mega-menu-list">
                <li><a href="#">Board Members</a></li>
                <li><a href="#">Executive Team</a></li>
              </ul>
            </div>
            <!-- END Nested Level 2 -->
          </li>
        </ul>
      </div>
    </div>
  </div>
</li>
```

**How to Add More Nesting Levels**

Just nest another .mega-menu-column inside any  ```<li>``` block:

**2️⃣ Level 3 Nested Menu**

```
<li class="cursor-card">
  <span>
    <a href="#">Board Members</a>
    <i class="bi bi-chevron-right"></i>
  </span>
  <!-- BEGIN Nested Level 3 -->
  <div class="mega-menu-column mega-menu-nested-panel mega-menu-content-padding-left hbmsu-nested-left-60">
    <h6>Board Members</h6>
    <ul class="mega-menu-list">
      <li><a href="#">Advisory Council</a></li>
      <li><a href="#">Committee Heads</a></li>
    </ul>
  </div>
  <!-- END Nested Level 3 -->
</li>
```

**Notes for Developers**

Use consistent class names:

.mega-menu, .mega-menu-column, .mega-menu-list, .cursor-card, etc.

Icons (```<i class="bi bi-chevron-right">```) help show which items have deeper levels.

Use data-menu, trigger-\*, and isCenterOfExcellenceTriggered classes to hook into JS handlers if needed.

Ensure spacing between nested panels with utility classes like:

.mega-menu-nested-panel

.mega-menu-content-padding-left

.hbmsu-nested-left-60, .hbmsu-nested-left-90, .hbmsu-nested-left-120

**_HBMSU Mega Menu – Guide to Creating Deeply Nested Menus ( MOBILE VIEW) _**

The same principles as the above is used for the mobile view but with slight changes.
for the mobile view, each nested sub menu should have same id as their aria-controls

```
<li class="border-bottom p-0 fw-bold fs-6 chervon-mobile-menu position-relative" role="none">
  <button class="d-flex justify-content-between align-items-center text-white text-decoration-none bg-transparent border-0 w-100 p-4 "
                role="menuitem" aria-haspopup="true" aria-expanded="false" aria-controls="ResearchSubMenuMobileItems"
                id="research-menu-btn" tabindex="0">
                <span>Research</span>
                <i class="bi bi-chevron-right chervon-mobile-menu" data-text="Research" data-rotate="arabic"
                  aria-hidden="true"></i>
  </button>

              <!-- Nested Level 1;
              aria-controls="ResearchSubMenuMobileItems"
              id="ResearchSubMenuMobileItems"
               -->

              <ul id="ResearchSubMenuMobileItems" class="submenu d-none list-unstyled mt-2" role="menu"
                aria-label="Research submenu" aria-labelledby="research-menu-btn">
                <li role="none" class="hbmsu-border-none">
                  <a id="CenterofExcellenceTitle" href="#" role="menuitem" tabindex="-1" href="#" role="menuitem"
                    tabindex="-1" aria-haspopup="true" aria-expanded="false" aria-controls="CenterofExcellence"
                    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3">
                    Center of Excellence in Smart Learning (CESL)
                    <img src="./assets/icons/chevron-right.svg" data-rotate="arabic" class="CenterofExImg" alt=""
                      aria-hidden="true" />
                  </a>

                  <!-- Nested Level 2;
                    aria-controls="CenterofExcellence"
                    id="CenterofExcellence"
                    -->


                  <ul id="CenterofExcellence" role="menu" aria-label="Center of Excellence submenu"
                    class="submenu d-none list-unstyled mt-2 ms-3"
                    aria-labelledby="mobile_nested_sub_menu_second_level">
                    <li role="none">
                      <a id="mobile_nested_sub_menu_second_level" href="#" role="menuitem" tabindex="-1" href="#"
                        role="menuitem" tabindex="-1" aria-haspopup="true" aria-expanded="false"
                        aria-controls="CenterofExcellenceNested"
                        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3">
                        Center of Excellence in Smart Learning
                        <img src="./assets/icons/chevron-right.svg" data-rotate="arabic" class="CenterofExImg" alt=""
                          aria-hidden="true" />
                      </a>

                       <!-- Nested Level 3;
                        aria-controls="CenterofExcellenceNested"
                        id="CenterofExcellenceNested"
                        -->

                      <ul id="CenterofExcellenceNested" role="menu" aria-label="Center of Excellence submenu"
                        class="submenu d-none list-unstyled mt-2 ms-3" aria-labelledby="CenterofExcellenceTitle_">
                        <li role="none">
                          <a href="#" role="menuitem" tabindex="-1"
                            class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3">
                            Scientists & Researchers
                            <i class="bi bi-arrow-right" aria-hidden="true" role="presentation"
                              data-rotate="arabic"></i>
                          </a>
                        </li>
                      </ul>
                    </li>

                    <li role="none">
                      <a href="./Faculty_at_HBMSU_L.html" role="menuitem" tabindex="-1"
                        class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3">
                        Faculty & Researchers
                        <i class="bi bi-arrow-right" aria-hidden="true" role="presentation" data-rotate="arabic"></i>
                      </a>
                    </li>
                  </ul>
                </li>

                <li role="none">
                  <a href="./HBMSUConference_L.html" role="menuitem" tabindex="-1"
                    class="d-flex justify-content-between align-items-center text-white text-decoration-none py-3 px-3">
                    HBMSU Conference
                    <i class="bi bi-arrow-right" aria-hidden="true" role="presentation" data-rotate="arabic"></i>
                  </a>
                </li>

              </ul>

            </li>
            ```
