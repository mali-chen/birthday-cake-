const cakePlatter = document.querySelector(".cake-platter");
const candles = [];

// function to add a candle at the clicked position
function addCandle(x, y) {
  const candle = document.createElement("img");
            candle.src = "assets/unlit_candle.png";
            candle.className = "candle";
            candle.style.width = "400px"

  // get the position of the cake container
  const rect = cakePlatter.getBoundingClientRect();

  // calculate position relative to the cake container
  candle.style.left = (x - rect.left - 220) + "px"; // center horizontally
  candle.style.top = (y - rect.top - 200) + "px";   // center vertically

  // add candle to the cake
  cakePlatter.appendChild(candle);
  candles.push(candle);
}

// event listener for clicks on the cake
cakePlatter.addEventListener("click", (e) => {
  addCandle(e.clientX, e.clientY);
});

const video = document.getElementById("webcam");
const ctx = canvas.getContext("2d");
const WEBCAM_WIDTH = 300;
const WEBCAM_HEIGHT = 225;
canvas.width = WEBCAM_WIDTH;
canvas.height = WEBCAM_HEIGHT;

const isMobile = /Mobi|Android/i.test(navigator.userAgent);

// get the webcam to show
async function startWebcam() {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { width: 640, height: 480 },
    audio: false,
  });

  video.srcObject = stream;
  await video.play();
}

// draw video frames to canvas
function drawVideoToCanvas() {
  ctx.drawImage(video, 0, 0, WEBCAM_WIDTH, WEBCAM_HEIGHT);
  requestAnimationFrame(drawVideoToCanvas);
}

startWebcam();

async function sendFrames() {
  ctx.drawImage(video, 0, 0, WEBCAM_WIDTH, WEBCAM_HEIGHT);
  
  if (typeof hands !== 'undefined') {
    await hands.send({ image: video });
  }
  requestAnimationFrame(sendFrames);
}

video.onloadeddata = () => {
  sendFrames();
};

