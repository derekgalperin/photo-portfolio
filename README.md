# Derek Galperin, photographer

A static portfolio site: plain HTML, no build step.

- `index.html`: layout, styles, bio and contact links
- `photos.js`: captions, homepage order, opening photos and series
- `photos/`: the images, 2400px on the long edge
  - photos over 1400px also need a `-1200.jpg` copy (1200px long edge) for smaller screens
  - each opening photo also needs a `-thumb.jpg` (240px)
- `fonts/`: Oranienbaum (titles) and Quicksand (text) (SIL Open Font License)

To replace a photo, export it over the file with the same name (and its copies), then update its width and height in `photos.js`.

Photos © Derek Galperin. All rights reserved.
