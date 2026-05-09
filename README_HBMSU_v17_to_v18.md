## Updates for file Changed

### Edited custom-css-effect.css file :

## Added this Css Style to custom-css-effect.css file

```css
.hbmsu-white-overide {
  color: #fff !important;
}
```

### Edited programDetails.html file ( Added hbmsu-white-overide class to html element):

## BEFORE

```html
<div class="d-flex flex-column gap-4 flex-one">
  <h2
    id="assessment-title"
    class="m-0 p-0 text-white fw-bold text-uppercase hbmsu-fs-16"
  >
    Assessment
  </h2>
  <p class="m-0 p-0 text-white hbmsu-fw-600 hbmsu-fs-20">
    At HBMSU, your learning journey is supported by a structured and transparent
    assessment process that ensures both quality and continuous improvement.
  </p>
</div>
<div class="flex-one d-flex flex-column gap-4">
  <h3
    class="m-0 p-0 text-white hbmsu-fw-600 hbmsu-fs-16"
    id="assessment-methods-title"
  >
    Assessment Methods include
  </h3>
  <!-- OTHER HTML ELEMENT -->
</div>
```

## AFTER

```html
<div class="d-flex flex-column gap-4 flex-one">
  <h2
    id="assessment-title"
    class="m-0 p-0 text-white fw-bold text-uppercase hbmsu-fs-16 hbmsu-white-overide"
  >
    Assessment
  </h2>
  <p class="m-0 p-0 text-white hbmsu-fw-600 hbmsu-fs-20">
    At HBMSU, your learning journey is supported by a structured and transparent
    assessment process that ensures both quality and continuous improvement.
  </p>
</div>
<div class="flex-one d-flex flex-column gap-4">
  <h3
    class="m-0 p-0 text-white hbmsu-fw-600 hbmsu-fs-16 hbmsu-white-overide"
    id="assessment-methods-title"
  >
    Assessment Methods include
  </h3>
</div>
```
