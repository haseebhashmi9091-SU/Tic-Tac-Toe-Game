let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#resetbtn");
let newbtn=document.querySelector("#newbtn");
let messageContainer=document.querySelector(".messageContainer");
let msg=document.querySelector("#msg");

let turnO=true;  //player X ,player O
const winPattrens=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [0,4,8]
]
const checkDraw = () => {
    let filled = 0;

    for (let box of boxes) {
        if (box.innerText !== "") {
            filled++;
        }
    }

    if (filled === 9) {
        msg.innerText = "Game Draw!";
        messageContainer.classList.remove("hide");
        disableBoxes();
    }
};

const resetgame=()=>{
    turnO=true;
    enableBoxes();
    messageContainer.classList.add("hide");
}

const disableBoxes=()=>{
    for (let box of boxes){
        box.style.pointerEvents = "none";
    }
};

const enableBoxes=()=>{
    for (let box of boxes){
        box.style.pointerEvents ="auto";
        box.innerText="";
    }
};

const showWinner=(winner)=>{
    msg.innerText=`Congratulation,winner is ${winner}`;
    messageContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner=()=>{
    for(let pattren of winPattrens){
         let pos1Val=boxes[pattren[0]].innerText;
        let pos2Val=boxes[pattren[1]].innerText;
        let pos3Val=boxes[pattren[2]].innerText;

        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val==pos2Val && pos2Val==pos3Val ){
                console.log("winner",pos1Val);
                showWinner(pos1Val);
                return;
            }
        }
    }
   
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
        box.style.pointerEvents = "none";
        checkWinner();

         if (messageContainer.classList.contains("hide")) {
            checkDraw();
    }
});
});
newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);