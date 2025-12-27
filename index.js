import EnemyController from "./EnemyController.js";
import Player from "./Player.js";
import BulletController from "./BulletController.js";

let playerBulletController;
let enemyBulletController;
let enemyController;
let player;
let canvas;
let ctx;
let interval;
let isGameOver = false;
let didWin = false;
let startInterval 
let background

function createModal() {
  const modal = document.createElement("div");
  modal.classList.add("modal");
  document.body.append(modal);
}

function createShadow() {
  const shadow = document.createElement("div");
  shadow.classList.add("shadow");
  document.body.append(shadow);
}

function createModalTitle(title) {
  const modal = document.querySelector(".modal");
  const modalTitle = document.createElement("div");
  modalTitle.classList.add("modalTitle");
  modalTitle.innerHTML = title;
  modal.append(modalTitle);
}

function createModalButton(text, container, clickFunction) {
  const modal = document.querySelector(`.${container}`);
  const modalButton = document.createElement("div");
  modalButton.classList.add("modalButton");
  modalButton.innerHTML = text;
  modalButton.onclick = clickFunction
  modal.append(modalButton);
}

function start() {
  createModal();
  createShadow();
  setTimeout(() => {
    createModalTitle("Готов сыграть?");
    createModalButton("Начать игру", 'modal', () => {
      const modal = document.querySelector(".modal");
  const modalTitle = document.querySelector(".modalTitle");
  const modalButton = document.querySelector(".modalButton");
  const shadow = document.querySelector(".shadow");
    modal.removeChild(modalTitle);
    modal.removeChild(modalButton);
    modal.classList.add("reverse");
    setTimeout(() => {
      document.body.removeChild(shadow);
      document.body.removeChild(modal);
      localStorage.setItem('difficulty', '0.5');
      init();
    }, 800);
  });
  }, 1000);
}
start();

function init() {
  initContainer();
  initManagement();
  initLevels();
  initRestart();
  initCanvas();
  playerBulletController = new BulletController(canvas, 5+10*localStorage.getItem('difficulty'), "red", true);
 enemyBulletController = new BulletController(canvas, 4, "white", false);
 enemyController = new EnemyController(
  canvas,
  enemyBulletController,
  playerBulletController
);
player = new Player(canvas, 3, playerBulletController);
}
function initContainer() {
  const container = document.createElement('div')
  container.classList.add('container')
  document.body.append(container)
}

function initManagement() {
  const container = document.querySelector('.container')
  const management = document.createElement('div')
  management.classList.add('management')
  container.append(management)
}

function initLevels() {
  const management = document.querySelector('.management')
  const levels = document.createElement('div')
  levels.classList.add('levels')
  management.append(levels)
  for (let i = 0; i < 4; i++) {
    const level = document.createElement('div')
    level.classList.add('level')
    levels.append(level)
    switch(i) {
      case 0: 
        level.innerHTML = 'Легкий'; 
        level.id = 'light'
        level.onclick = (event) => {
        if (level.classList.contains('active')) {event.preventDefault()}
        else {localStorage.setItem('difficulty','0.5')
          changeLevel()}
      }; break;
      case 1:
        level.innerHTML = 'Средний';
        level.id = 'medium'
        level.onclick = (event) => {
          if (level.classList.contains('active')) {event.preventDefault()}
          else {localStorage.setItem('difficulty','0.6')
          changeLevel()}
        }; break;
      case 2: 
      level.innerHTML = 'Тяжелый';
      level.id = 'high'
      level.onclick = (event) => {
        if (level.classList.contains('active')) {event.preventDefault()}
        else {localStorage.setItem('difficulty','0.7')
          changeLevel()}
      }; break;
      case 3: 
      level.innerHTML = 'Эксперт';
      level.id = 'expert'
      level.onclick = (event) => {
        if (level.classList.contains('active')) {event.preventDefault()}
        else {localStorage.setItem('difficulty','0.8')
          changeLevel()}
      }; break;
    }
  }
  switch(localStorage.getItem('difficulty')) {
    case '0.5': document.getElementById('light').classList.add('active'); break;
    case '0.6': document.getElementById('medium').classList.add('active'); break;
    case '0.7': document.getElementById('high').classList.add('active'); break;
    case '0.8': document.getElementById('expert').classList.add('active'); break;
    default: document.getElementById('light').classList.add('active'); break;
  }
}

function changeLevel() {
  createModal();
  createShadow();
  setTimeout(() => {
    createModalTitle("Хочешь поменять уровень?");
    const btnContainer = document.createElement('div')
    btnContainer.classList.add('btnContainer')
    const modal = document.querySelector(".modal");
    modal.append(btnContainer)
    createModalButton("Поменяй", 'btnContainer', () => {
  const modalTitle = document.querySelector(".modalTitle");
  const shadow = document.querySelector(".shadow");
    modal.removeChild(modalTitle);
    modal.removeChild(btnContainer);
    modal.classList.add("reverse");
    setTimeout(() => {
      document.body.removeChild(shadow);
      document.body.removeChild(modal);
      document.body.removeChild(document.body.querySelector('.container'))
      clearInterval(interval)
      init()
    }, 800);
  });
  createModalButton("Отмени", 'btnContainer', () => {
    const modalTitle = document.querySelector(".modalTitle");
    const shadow = document.querySelector(".shadow");
      modal.removeChild(modalTitle);
      modal.removeChild(btnContainer);
      modal.classList.add("reverse");
      setTimeout(() => {
        document.body.removeChild(shadow);
        document.body.removeChild(modal);
      }, 800);
    });
  }, 1000);
}

function initCanvas() {
const container = document.querySelector('.container')
canvas = document.createElement('canvas')
ctx = canvas.getContext("2d");
canvas.width = 600;
canvas.height = 600;
container.append(canvas)
background = new Image();
background.src = "images/space.png";
interval = setInterval(game, 1000 / 60);
startInterval = performance.now()

}

function game() {
  checkGameOver();
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
  if (!isGameOver) {
    enemyController.draw(ctx);
    player.draw(ctx);
    playerBulletController.draw(ctx);
    enemyBulletController.draw(ctx);
  } else {
    clearInterval(interval)
    let text = didWin ? "You Win" : "Game Over";
    let textOffset = didWin ? 3.5 : 5;
    ctx.fillStyle = "white";
    ctx.font = "70px Arial";
    ctx.fillText(text, canvas.width / textOffset, canvas.height / 2);
    newGame()
  }
}

function checkGameOver() {
  if (isGameOver) {
    return;
  }

  if (enemyBulletController.collideWith(player)) {
    isGameOver = true;
  }

  if (enemyController.collideWith(player)) {
    isGameOver = true;
  }

  if (enemyController.enemyRows.length === 0) {
    enemyController.createEnemies()
    startInterval = performance.now()
  }  
  if (performance.now() - startInterval > 6500-5000*localStorage.getItem('difficulty')) {
      startInterval = performance.now()
      enemyController.createEnemies()
  }
}

function initRestart() {
  const management = document.querySelector('.management')
  const restart = document.createElement('div')
  restart.classList.add('restart')
  restart.innerHTML = 'Новая игра'
  management.append(restart)
  restart.onclick = newGame
}

function newGame() {
  createModal();
  createShadow();
  setTimeout(() => {
    createModalTitle("Хочешь начать заново?");
    const btnContainer = document.createElement('div')
    btnContainer.classList.add('btnContainer')
    const modal = document.querySelector(".modal");
    modal.append(btnContainer)
    createModalButton("Давай", 'btnContainer', () => {
  const modalTitle = document.querySelector(".modalTitle");
  const shadow = document.querySelector(".shadow");
    modal.removeChild(modalTitle);
    modal.removeChild(btnContainer);
    modal.classList.add("reverse");
    setTimeout(() => {
      document.body.removeChild(shadow);
      document.body.removeChild(modal);
      document.body.removeChild(document.body.querySelector('.container'))
      clearInterval(interval)
      isGameOver = false
      init()
    }, 800);
  });
  createModalButton("Отменить", 'btnContainer', () => {
    const modalTitle = document.querySelector(".modalTitle");
    const shadow = document.querySelector(".shadow");
      modal.removeChild(modalTitle);
      modal.removeChild(btnContainer);
      modal.classList.add("reverse");
      setTimeout(() => {
        document.body.removeChild(shadow);
        document.body.removeChild(modal);
      }, 800);
    });
  }, 1000);
}