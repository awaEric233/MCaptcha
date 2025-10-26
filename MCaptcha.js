var dictionary = [
  '铁剑',
  '铁镐',
  '铁锹',
  '箱子',
  '唱片机',
  '音符盒',
  '钻石块',
  '红石块',
];
var dictResource = [
  ['0', '1'],
  ['0', '1'],
  ['0', '1'],
  ['2'],
  ['2', '3'],
  ['2', '4'],
  ['3'],
  ['4'],
];
var dictVerify = [
  [
    ['-', '0', '-'],
    ['-', '0', '-'],
    ['-', '1', '-'],
  ],
  [
    ['0', '0', '0'],
    ['-', '1', '-'],
    ['-', '1', '-'],
  ],
  [
    ['-', '0', '-'],
    ['-', '1', '-'],
    ['-', '1', '-'],
  ],
  [
    ['2', '2', '2'],
    ['2', '-', '2'],
    ['2', '2', '2'],
  ],
  [
    ['2', '2', '2'],
    ['2', '3', '2'],
    ['2', '2', '2'],
  ],
  [
    ['2', '2', '2'],
    ['2', '4', '2'],
    ['2', '2', '2'],
  ],
  [
    ['3', '3', '3'],
    ['3', '3', '3'],
    ['3', '3', '3'],
  ],
  [
    ['4', '4', '4'],
    ['4', '4', '4'],
    ['4', '4', '4'],
  ],
];

function ranInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}
var random;

function initializeCaptcha() {
  random = ranInt(0, dictionary.length - 1);
  document.getElementById('mcaptcha-prompt').innerText = dictionary[random];
  document.getElementById('mcaptcha-verify').innerHTML = '';
  for (var i = 0; i < 3; i++) {
    for (var j = 0; j < 3; j++) {
      document.getElementById('mcaptcha-verify').innerHTML += `
        <img class="image-drop" src=""/>
        `;
    }
    document.getElementById('mcaptcha-verify').innerHTML += '<br />';
  }
}
function initializeCraft() {
  document.getElementById('mcaptcha-craft').innerHTML = `
    <img
      class="image-drag"
      id="mcaptcha-craft-erase"
      src="./Assets/Recipe/Erase.png"
      draggable="true"
    />
    <br />
    `;
  dictResource[random].forEach((item, idx) => {
    document.getElementById('mcaptcha-craft').innerHTML += `
      <img class="image-drag" src="./Assets/Recipe/${item}.png" draggable="true"/>
      <br />
      `;
  });
}
let dragged = null;
function initializeDrag() {
  dragged = null;
  const source = Array.from(document.getElementsByClassName('image-drag'));
  source.forEach((item, idx) => {
    item.addEventListener('dragstart', (event) => {
      dragged = event.target;
    });
  });
  const target = Array.from(document.getElementsByClassName('image-drop'));
  target.forEach((item, idx) => {
    item.addEventListener('drop', (event) => {
      event.preventDefault();
      if (event.target.className === 'image-drop') {
        if (dragged.id == 'mcaptcha-craft-erase') {
          event.target.src = '';
        } else {
          event.target.src = dragged.src;
        }
      }
    });
    item.addEventListener('dragover', (event) => {
      event.preventDefault();
    });
  });
}

initializeCaptcha();
initializeCraft();
initializeDrag();

document
  .getElementById('mcaptcha-confirm')
  .addEventListener('click', (event) => {
    var result = true;
    var forms = Array.from(document.getElementsByClassName('image-drop'));
    var correct = dictVerify[random][0]
      .concat(dictVerify[random][1])
      .concat(dictVerify[random][2]);
    forms.forEach((item, idx) => {
      var src = item.src.split('/');
      if (correct[idx] == '-') {
        if (src[src.length - 1] != '') {
          result = false;
        }
      } else {
        if (src[src.length - 1] != correct[idx] + '.png') {
          result = false;
        }
      }
    });
    Array.from(document.getElementsByClassName('image-drop')).forEach(
      (item, idx) => {
        item.classList.add(result ? 'image-drop-pass' : 'image-drop-error');
      }
    );
    if (!result) {
      window.setTimeout(() => {
        Array.from(document.getElementsByClassName('image-drop')).forEach(
          (item, idx) => {
            initializeCaptcha();
            initializeCraft();
            initializeDrag();
          }
        );
      }, 1000);
    } else {
      return;
    }
  });
