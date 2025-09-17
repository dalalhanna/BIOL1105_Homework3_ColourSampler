// Minimal JS for red/blue sampler
const POPULATION_SIZE = 200;
const P_RED = 0.5; // true probability of red in population

const populationEl = document.getElementById('population');
const sampleEl = document.getElementById('sample');
const nSlider = document.getElementById('n');
const nVal = document.getElementById('nVal');
const redCountEl = document.getElementById('redCount');
const blueCountEl = document.getElementById('blueCount');
const phatEl = document.getElementById('phat');
const redBar = document.getElementById('redBar');
const blueBar = document.getElementById('blueBar');
const drawBtn = document.getElementById('drawBtn');
const resetBtn = document.getElementById('resetBtn');

function shuffle(arr){
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildPopulation(){
  populationEl.innerHTML = '';
  const colors = Array.from({length: POPULATION_SIZE}, (_, i) => i < POPULATION_SIZE/2 ? 'red' : 'blue');
  shuffle(colors).forEach(c => {
    const d = document.createElement('div');
    d.className = `dot ${c}`;
    populationEl.appendChild(d);
  });
}

function drawSample(n){
  sampleEl.innerHTML = '';
  let red = 0, blue = 0;
  for(let i=0;i<n;i++){
    const c = Math.random() < P_RED ? 'red' : 'blue';
    if (c === 'red') red++; else blue++;
    const d = document.createElement('div');
    d.className = `dot ${c}`;
    sampleEl.appendChild(d);
  }
  const phat = red / n;
  redCountEl.textContent = red;
  blueCountEl.textContent = blue;
  phatEl.textContent = phat.toFixed(3);
  redBar.style.height = `${Math.round(phat*100)}%`;
  blueBar.style.height = `${Math.round((1-phat)*100)}%`;
}

nSlider.addEventListener('input', () => { nVal.textContent = nSlider.value; });

drawBtn.addEventListener('click', () => drawSample(parseInt(nSlider.value,10)));
resetBtn.addEventListener('click', () => { buildPopulation(); drawSample(parseInt(nSlider.value,10)); });

// init
nVal.textContent = nSlider.value;
buildPopulation();
drawSample(parseInt(nSlider.value,10));
