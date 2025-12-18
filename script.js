const board = document.getElementById("game-board");
const boardSize= 20;
const cells = [];
let snake =[210,209];
let direction =1;
let foodIndex;
let score = 0;

function createBoard(){
  for(let i=0; i<boardSize*boardSize;i++){
    const cell = document.createElement("div");
    cell.classList.add('cell')
    board.appendChild(cell);
    cells.push(cell);
  }
}

function drawSnake(){
  cells.forEach(cell=>cell.classList.remove("snake"));
  snake.forEach(index=>cells[index].classList.add("snake"));
}

function moveSnake(){
  const head = snake[0] + direction;

   if(snake.includes(head) ||
   (direction === 1 && head% boardSize ===0)||
   (direction === -1 && snake[0] % boardSize ===0) || (direction === -boardSize && head <0) ||(direction === boardSize && head >= boardSize * boardSize)){
      document.getElementById("game-over-message").innerText = `Game Over ! Your Score: ${score}`
      document.getElementById("restart-btn").style.display = 'inline-flex';
      clearInterval(game)
      return
  }
  snake.unshift(head);
  if(head === foodIndex){
    score++;
    placeFood();
  }else{
    snake.pop()
  }
  drawSnake()
}
function controls(e){
  if(e.key === "ArrowRight" && direction !== -1){
    direction = 1
  }else if(e.key === 'ArrowLeft' && direction !== 1){
      direction = -1;
  }else if(e.key === 'ArrowUp' && direction !== boardSize){
    direction = -boardSize
  }else if(e.key === 'ArrowDown' && direction !== -boardSize){
      direction =  boardSize
  }

}

function setDirection(dir){

  if(dir === 'up' && direction !== boardSize){
    direction = -boardSize;
  }
  else if(dir === 'down' && direction !== -boardSize){
    direction = boardSize;
  }else if(dir === 'left' && direction !== 1){
     direction = -1;
  }else if(dir === 'right' && direction !== -1){
     direction = 1
  }
}

function placeFood (){
  do{
    foodIndex = Math.floor(Math.random() * cells.length)
  }while(snake.includes(foodIndex));
  cells.forEach(cell =>cell.classList.remove('food'));
  cells[foodIndex].classList.add('food')
}

createBoard()

drawSnake()
placeFood()
document.addEventListener("keydown",controls
)
const game = setInterval(moveSnake,200)