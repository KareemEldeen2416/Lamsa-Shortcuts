const squares = document.getElementsByClassName("square");
const controlButtons = document.getElementsByClassName("shortcut");
const createButtton = document.getElementsByClassName("create");
let target_square =0;
let random_number =0;
let soldier_image = "<img src= 'soldier.png' alt='' class='piece'>";
let copied = false;
let saved = false;
let saved_items = []
let current_index = -1;


function clear_squares(){
  for(let i  =0 ;i<squares.length;i++){
    // squares[i].innerHTML = "";
    if(!(saved_items.includes(i))){
    squares[i].innerHTML = "";
    }
    
  }
}


function create_soldier(){
  clear_squares()
  random_number = Math.floor(Math.random()*20 + 20);
  // squares[random_number].innerHTML =  soldier_image;
  // current_index = random_number;
  if(!(saved_items.includes(random_number))){
    squares[random_number].innerHTML =  soldier_image;
    current_index = random_number;
  }else{
    create_soldier()
  }
}

function control_y(){
  if (random_number > 7){
    clear_squares()
    random_number -= 8;
    squares[random_number].innerHTML = soldier_image;
  }
}

function control_z(){
  if (random_number < 56){
    clear_squares()
    random_number += 8;
    squares[random_number].innerHTML = soldier_image;
  }
}

function control_c(){
  copied = true;
  saved_items.push(current_index);
}

function control_v(){
  if(target_square != 0 && copied == true){
    target_square.innerHTML = soldier_image;
    target_square = 0;
    copied = false;
  }
}

function control_x(){
  console.log(target_square.parentElement);
  console.log(target_square.parentElement.tagName);
  console.log(target_square.parentElement.className);
  if(target_square.parentElement.classList.contains('square')){
    target_square.parentElement.innerHTML = "";
    target_square = 0;
  }
}

function control_s(){
  if(!saved_items.includes(current_index)){
    saved_items.push(current_index);
  }
}

function get_target(e){
  element = e.target;
  if(element.innerHTML == ""){
    target_square = element;
    target_square.setAttribute("style","background-color:#f1e2fe;")
  }
}

for(let i = 0;i<squares.length;i++){
  squares[i].addEventListener("click",get_target)
}

createButtton[0].addEventListener("click",create_soldier);
controlButtons[0].addEventListener("click",control_y);
controlButtons[1].addEventListener("click",control_z);
controlButtons[2].addEventListener("click",control_x);
controlButtons[3].addEventListener("click",control_s);
controlButtons[4].addEventListener("click",control_c);
controlButtons[5].addEventListener("click",control_v);

console.log(Math.random() * 10)