const imageUpload = document.getElementById("imageUpload");
const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const resultsEl = document.getElementById("results");
const photoModeBtn = document.getElementById("photoMode");
const cameraModeBtn = document.getElementById("cameraMode");

let model;
let isCameraMode = false;
let stream;

async function loadModel() {
  resultsEl.textContent = "Loading model...";
  model = await cocoSsd.load();
  resultsEl.textContent = "✅ Model loaded! Choose mode above.";
}
loadModel();

photoModeBtn.addEventListener("click", () => {
  stopCamera();
  isCameraMode = false;
  video.style.display = "none";
  canvas.style.display = "none";
  imageUpload.style.display = "block";
  resultsEl.textContent = "Upload a photo to detect objects.";
});

cameraModeBtn.addEventListener("click", async () => {
  if (!model) return alert("Model still loading...");
  isCameraMode = true;
  imageUpload.style.display = "none";
  video.style.display = "block";
  canvas.style.display = "block";
  resultsEl.textContent = "Detecting in real-time...";
  await startCamera();
});

imageUpload.addEventListener("change", handleImageUpload);

async function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file || !model) return;

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = async () => {
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);
    canvas.style.display = "block";

    const predictions = await model.detect(img);
    drawPredictions(predictions);
  };
}

async function startCamera() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
    });
    video.srcObject = stream;
    video.onloadedmetadata = () => {
      video.play();
      detectFrame();
    };
  } catch (err) {
    alert("Camera not accessible on this device.");
  }
}

function stopCamera() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    stream = null;
  }
}

async function detectFrame() {
  if (!isCameraMode) return;
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  ctx.drawImage(video, 0, 0);
  const predictions = await model.detect(video);
  drawPredictions(predictions);
  requestAnimationFrame(detectFrame);
}

function drawPredictions(predictions) {
  ctx.lineWidth = 2;
  ctx.font = "18px Arial";
  ctx.textBaseline = "top";

  const filtered = predictions.filter(pred =>
    ["chair", "dining table", "cup", "bottle", "person", "bowl"].includes(pred.class)
  );

  filtered.forEach(pred => {
    const [x, y, width, height] = pred.bbox;
    ctx.strokeStyle = "#00ff88";
    ctx.strokeRect(x, y, width, height);
    ctx.fillStyle = "#00ff88";
    ctx.fillText(`${pred.class} (${(pred.score * 100).toFixed(1)}%)`, x, y - 20);
  });

  resultsEl.textContent = filtered.length
    ? "Detected: " + filtered.map(f => f.class).join(", ")
    : "No restaurant objects detected.";
}