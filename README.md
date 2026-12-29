# Simple Canvas

A small drawing app that runs in the browser. Pick a colour, draw with a mouse, finger or pen, then download your art or save it to an online gallery.

## Features

- Draw on a 400 × 500 canvas with mouse, touch or pen
- Choose any colour
- Reset the canvas
- Download drawings as PNG or JPEG
- Save drawings to an online gallery
- View, download and delete saved drawings

## Built with

- HTML5 Canvas
- CSS
- JavaScript
- Firebase Firestore

## Getting started

1. Clone the repository:

   ```bash
   git clone https://github.com/DeadYasuoMain/Simple-Canvas.git
   ```

2. Open `index.html` in your browser.

The gallery needs an internet connection to reach Firebase.

To use your own database, create a Firebase project with Firestore, set its security rules, and replace `firebaseConfig` in both `script.js` and `gallery.html`.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Drawing page |
| `styles.css` | Styles for the drawing page |
| `script.js` | Drawing, downloads and saving to the gallery |
| `gallery.html` | Online gallery |
| `image/` | Images, including the site icon |
| `LICENCE.txt` | Licence |

## Images

|  - Desktop (1366 x 768) | - Mobile (2340 x 1080) |
| --- | ------ |
| <img src="image/Simple-canvas-desktop.png" alt="Simple Canvas screenshot" width="400"> | <img src="image/Simple-canves-mobile.jpeg" alt="Simple Canvas screenshot" width="200"> |

## Known limitations

- Fast strokes can appear dotted
- A single tap does not draw
- JPEG downloads can have a black background

## Licence

Released under the MIT Licence. See [LICENCE.txt](LICENCE.txt).
