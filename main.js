// Write your JavaScript code here!
var planets = [
  ['Pluto', 0.06],
  ['Neptune', 1.148],
  ['Uranus', 0.917],
  ['Saturn', 1.139],
  ['Jupiter', 2.640],
  ['Mars', 0.3895],
  ['Moon', 0.1655],
  ['Earth', 1],
  ['Venus', 0.9032],
  ['Mercury', 0.377],
  ['Sun', 27.9]
];

// 1) Populate the dropdown with planet names
function populateDropdown() {
  var select = document.getElementById('planets');
  select.innerHTML = '';
  planets.forEach(function (pair) {
    var opt = document.createElement('option');
    opt.value = pair[0];       // planet name as value
    opt.textContent = pair[0]; // text shown to user
    select.appendChild(opt);
  });
}

// 2) Calculate the new weight for a given planet
function calculateWeight(weight, planetName) {
  var found = planets.find(function (p) { return p[0] === planetName; });
  if (!found) return NaN;
  var multiplier = found[1];
  return weight * multiplier;
}

// 3) Handle button click: read inputs, compute, display
function handleClickEvent() {
  var userWeight = parseFloat(document.getElementById('user-weight').value);
  var planetName = document.getElementById('planets').value;

  if (isNaN(userWeight)) {
    document.getElementById('output').textContent = 'Please enter a valid number for weight.';
    return;
  }

  var result = calculateWeight(userWeight, planetName);
  document.getElementById('output').textContent =
    'If you were on ' + planetName + ', you would weigh ' + result.toFixed(2) + ' lbs!';
}

// 4) Wire up button and populate dropdown on load
document.getElementById('calculate-button').onclick = handleClickEvent;
populateDropdown();
