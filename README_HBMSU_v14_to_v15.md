## Updates for css file

### Edited custom-css-effect.css file :

## BEFORE

```css
html[dir="rtl"] .end-0 {
  right: 0;
  /* right: auto !important; */
}

.custom-side-bar-menu {
  color: rgba(255, 255, 255, 0.7);
  /* OTHER CSS STYLES */
}
.hbmsu-logo {
  width: 264px;
  height: 64px;
  scale: 1.3;
}
```

## AFTER

### Added This style to menu.css file :

```css
html[dir="rtl"] .end-0 {
  left: 0 !important;
  right: auto !important;
}

.custom-side-bar-menu {
  color: rgba(255, 255, 255, 0.7) !important;
  /* OTHER CSS STYLES */
}

.hbmsu-logo {
  width: 264px;
  height: 64px;
}
```
