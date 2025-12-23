// select the cake container
const cakePlatter = document.querySelector(".cake-platter");

// array to keep track of added candles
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
