## Structural & Layout Updates (31th/03/2026)

---

### WHAT CHANGED IN THE HTML FILES :
Here's what was changed:

index.html — Publications & Journals is now wrapped in a new-hbmsu-dropdown-item-wrapper div with a new-hbmsu-submenu panel containing the three nested items (Scientists and researchers, Faculty and researchers, Edtech companies). Grants & Awards and HBMSU Conference stay as plain items (no wrapper, no submenu).

css/menu.css — Added:

.new-hbmsu-dropdown-item-wrapper — position: relative so the submenu can anchor to it
.new-hbmsu-has-submenu — arrow stays visible (not hidden by default) to signal there's a child panel
.new-hbmsu-submenu — absolutely positioned flyout to the right (left: 100%), hidden by default with opacity/visibility transition
.new-hbmsu-dropdown-item-wrapper:hover .new-hbmsu-submenu — reveals the panel on hover
.new-hbmsu-submenu-item — same visual style as the parent dropdown items with the same arrow-slide-in effect on hover
How it's dynamic: any item you want to add a submenu to just needs wrapping in new-hbmsu-dropdown-item-wrapper + adding a new-hbmsu-submenu div inside. Items without that wrapper behave exactly as before — no JavaScript needed!.

### Before ( Research menu item) :
```html
    <!-- Research Menu -->
          <div class="new-hbmsu-menu-item">
            <button class="new-hbmsu-menu-button">
              Research
              <svg class="new-hbmsu-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div class="new-hbmsu-dropdown">
              <a href="./Publications_and_Journals_L.html" class="new-hbmsu-dropdown-item">
                Publications & Journals
                <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a href="./Grants_and_Endowments_L.html" class="new-hbmsu-dropdown-item">
                Grants & Awards
                <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a href="./HBMSUConference_L.html" class="new-hbmsu-dropdown-item">
                HBMSU Conference
                <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
```

### After ( Research menu item)

```html
 <!-- Research Menu -->
            <div class="new-hbmsu-menu-item">
            <button class="new-hbmsu-menu-button">
              Research
              <svg class="new-hbmsu-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div class="new-hbmsu-dropdown">
              <div class="new-hbmsu-dropdown-item-wrapper">
                <a href="#" class="new-hbmsu-dropdown-item new-hbmsu-has-submenu">
                  Centre of Excellence
                  <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
                <div class="new-hbmsu-submenu">
                  <a href="#" class="new-hbmsu-submenu-item">
                    Scientists and Researchers
                    <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                  <a href="#" class="new-hbmsu-submenu-item">
                    Faculty and Reseearchers
                    <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                  <a href="#" class="new-hbmsu-submenu-item">
                    Edtech Companies
                    <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                  <a href="#" class="new-hbmsu-submenu-item">
                    Higher Education Institutions
                    <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                  <a href="#" class="new-hbmsu-submenu-item">
                    Think-Tanks
                    <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                  <a href="#" class="new-hbmsu-submenu-item">
                    Investment Fund
                    <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
              <a href="./Publications_and_Journals_L.html" class="new-hbmsu-dropdown-item">
                Publications & Journals
                <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a href="./Grants_and_Endowments_L.html" class="new-hbmsu-dropdown-item">
                Grants & Awards
                <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a href="./HBMSUConference_L.html" class="new-hbmsu-dropdown-item">
                HBMSU Conference
                <svg class="new-hbmsu-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

```



## Updates for menu.css file
### Added This style to menu.css file :

```css
/* Dropdown item wrapper — needed for items that have a nested submenu */
.new-hbmsu-dropdown-item-wrapper {
  position: relative;
}

/* Keep the arrow always visible when the item has a submenu */
.new-hbmsu-has-submenu .new-hbmsu-arrow-icon {
  opacity: 1;
}

/* Highlight the parent item while hovering anywhere inside the wrapper */
.new-hbmsu-dropdown-item-wrapper:hover > .new-hbmsu-has-submenu {
  background: #f0f3f5;
  color: #2563eb;
}

/* Submenu flyout panel */
.new-hbmsu-submenu {
  position: absolute;
  top: 0;
  left: 100%;
  width: 240px;
  background: white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  opacity: 0;
  visibility: hidden;
  transform: translateX(-8px);
  transition: all 0.2s ease-out;
  z-index: 200;
}

.new-hbmsu-dropdown-item-wrapper:hover .new-hbmsu-submenu {
  opacity: 1;
  visibility: visible;
  transform: translateX(0);
}

.new-hbmsu-submenu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  color: #374151;
  text-decoration: none;
  font-size: 14px;
  border-bottom: 1px solid #f3f4f6;
  transition: all 0.2s;
}

.new-hbmsu-submenu-item:last-child {
  border-bottom: none;
}

.new-hbmsu-submenu-item:hover {
  background: #f0f3f5;
  color: #2563eb;
}

.new-hbmsu-submenu-item .new-hbmsu-arrow-icon {
  opacity: 0;
  transform: translateX(0);
  transition: all 0.2s;
}

.new-hbmsu-submenu-item:hover .new-hbmsu-arrow-icon {
  opacity: 1;
  transform: translateX(4px);
}

```


