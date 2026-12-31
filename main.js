const svgNS = "http://www.w3.org/2000/svg";

const svg = document.createElementNS(svgNS, "svg");
const w = window.innerWidth
const h = window.innerHeight
console.log(w, h)

const blank = "#00000000"
const col = "#ffbd22ff";
const rad = "1.3rem"
const mul = 1.01

svg.setAttribute("width", w);
svg.setAttribute("height", h);
svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
svg.setAttribute("preserveAspectRatio", "xMidyMid slice");
svg.classList.add("intro")

var squareList = [];
const initSquare = document.createElementNS(svgNS, "rect");
initSquare.setAttribute("x", `${((w-(w/10)*mul))/2}`);
initSquare.setAttribute("y", `${((h-(h/10)*mul))/2}`);
initSquare.setAttribute("width", `${(w/10)*mul}`);
initSquare.setAttribute("height", `${(h/10)*mul}`);
initSquare.setAttribute("fill", `${col}`);
initSquare.setAttribute("rx", `${rad}`);
squareList.push(initSquare);
svg.appendChild(initSquare);

for(var i=1;i<10;i++) {
  const maskId = `ring-mask-${i}`;
  var outerW = (i+1)*(w/10);
  var outerH = (i+1)*(h/10);
  const innerW = outerW - (w/10);
  const innerH = outerH - (h/10);
  outerW *= mul
  outerH *= mul
  
  var addMask = document.createElementNS(svgNS, "mask");
  addMask.setAttribute("id", maskId);
  addMask.setAttribute("maskUnits", "userSpaceOnUse")

  var keep = document.createElementNS(svgNS, "rect");
  keep.setAttribute("x", (w-outerW) / 2);
  keep.setAttribute("y", (h-outerH) / 2);
  keep.setAttribute("width", outerW);
  keep.setAttribute("height", outerH);
  keep.setAttribute("fill", `white`);

  var hole = document.createElementNS(svgNS, "rect");
  hole.setAttribute("x", (w-innerW) / 2);
  hole.setAttribute("y", (h-innerH) / 2);
  hole.setAttribute("width", innerW);
  hole.setAttribute("height", innerH);
  hole.setAttribute("fill", `black`);
  hole.setAttribute("rx", `${rad}`);

  addMask.appendChild(keep);
  addMask.appendChild(hole);
  svg.appendChild(addMask);

  var square = document.createElementNS(svgNS, "rect");
  square.setAttribute("x", (w-outerW) / 2);
  square.setAttribute("y", (h-outerH) / 2);
  square.setAttribute("width", outerW);
  square.setAttribute("height", outerH);
  square.setAttribute("fill", col);
  square.setAttribute("mask", `url(#${maskId})`);
  square.setAttribute("rx", `${rad}`);

  squareList.push(square);
  svg.appendChild(square);
}

document.addEventListener("DOMContentLoaded", (event) => {
  // if (document.body.querySelector(":scale > svg") !== null) {
  //   document.body.removeChild(document.body.querySelector(":scale > svg"));
  // }
  // setupSvg();
  runOpeningAnimation(shouldPlayIntro());
});

function shouldPlayIntro() {
  // Check how the user arrived at the page
  const navEntries = performance.getEntriesByType('navigation');
  const isReload = navEntries.length > 0 && navEntries[0].type === 'reload';

  // Check if they've already seen the intro in this tab session
  const hasPlayed = sessionStorage.getItem('introPlayed') === 'true';

  // Play if it's a fresh session OR if the user manually reloaded the page
  if (!hasPlayed || isReload) {
    sessionStorage.setItem('introPlayed', 'true');
    return true;
  }

  return false;
}

function waitAccurate(ms) {
  return new Promise((resolve) => {
    const start = performance.now();

    function checkTime(now) {
      if (now - start >= ms) {
        resolve();
      } else {
        requestAnimationFrame(checkTime);
      }
    }

    requestAnimationFrame(checkTime);
  });
}

// Animation
async function runOpeningAnimation(play) {
  document.body.appendChild(svg)
  if (play) {
    await waitAccurate(500);
    for(var i=0;i<10;i++) {
      squareList[i].classList.add("transSquare");
      squareList[i].classList.add("goneSquare");
      await waitAccurate(50);
    }
  }
  else {
      for(var i=0;i<10;i++) {
        squareList[i].classList.add("goneSquare");
      }
  }
}

// // Animate
// window.onload = function() {
//     // Usage
//     runOpeningAnimation(shouldPlayIntro());
// }
