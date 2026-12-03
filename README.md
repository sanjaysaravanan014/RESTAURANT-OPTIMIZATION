# Restaurant Vision Mobile 🍽️

A lightweight, mobile-friendly web application that detects common restaurant objects in real time or from uploaded photos using **TensorFlow.js** and the **COCO-SSD** object detection model—running entirely in the browser with no backend required.

## Features

- **Photo Detection Mode (`📸 Detect from Photo`)**: Upload an image or take a photo on mobile (`capture="environment"`) to detect objects and render bounding boxes with confidence scores.
- **Real-Time Camera Detection (`🎥 Real-Time Detection`)**: Streams the device's rear camera (`facingMode: "environment"`) and runs frame-by-frame detection via `requestAnimationFrame`.
- **Restaurant-Focused Object Filtering**: Filters COCO-SSD predictions to relevant restaurant classes:
  - `chair`
  - `dining table`
  - `cup`
  - `bottle`
  - `person`
  - `bowl`
- **Mobile-Responsive Dark UI**: High-contrast `#0b0b0b` / `#00ff88` interface designed for mobile and desktop viewports.

## Tech Stack

- **HTML5 / CSS3 / Vanilla JavaScript**
- **[TensorFlow.js](https://www.tensorflow.org/js)** (`@tensorflow/tfjs` via jsDelivr CDN)
- **[COCO-SSD](https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd)** (`@tensorflow-models/coco-ssd` via jsDelivr CDN)

## Project Structure

```text
restaurant-vision-mobile/
├── index.html   # App layout, TensorFlow.js & COCO-SSD CDN scripts
├── script.js    # Model loading, photo/camera modes, bounding-box rendering
├── style.css    # Dark-mode & mobile-responsive styling
├── .gitignore   # OS, editor, and temporary file exclusions
└── README.md    # Project documentation
```

## Running Locally

> **Note:** Real-time camera access (`navigator.mediaDevices.getUserMedia`) requires a secure context (`http://localhost` or `https://`). Opening `index.html` directly via `file://` may restrict camera permissions.

1. Clone or download this repository:
   ```bash
   git clone <your-repo-url>
   cd restaurant-vision-mobile
   ```
2. Start a local static server from the project directory:
   ```bash
   # Using Python 3
   python -m http.server 8123
   ```
   *(Or using Node.js: `npx serve .`)*
3. Open `http://localhost:8123` in your browser.
4. Wait for `✅ Model loaded! Choose mode above.` to appear, then select **Detect from Photo** or **Real-Time Detection**.

## Browser Notes

- An internet connection is required on load to fetch `@tensorflow/tfjs` and `@tensorflow-models/coco-ssd` from `cdn.jsdelivr.net`.
- For mobile rear-camera testing over a local network, serve the app over HTTPS (camera access on non-`localhost` origins is blocked by modern mobile browsers over plain HTTP).

## Credits

© 2025 SmartVision AI
