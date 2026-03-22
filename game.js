let boxes =document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");
let newgamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turnO= true;//playerx , playerO

const Winpatterns = [
     [0,1,2],
     [0,3,6],
     [0,4,8],
     [1,4,7],
     [2,5,8],
     [2,4,6],
     [3,4,5],
     [6,7,8],
];
 const reset=() =>{
   turnO=true;
   enableboxes();
   msgcontainer.classList.add("hide");
 };
boxes.forEach((box)=>{
     box.addEventListener("click",()=>{
    console.log("box was clicked");
    if (turnO){//player O
     box.innerHTML="O";
     turnO = false;
    } else {//player X
     box.innerHTML="X";
     turnO = true;
    }
    box.disabled=true;
    checkwinner();
    });  
});
  
    const disableboxes =() => {
       for (let box of boxes){
         box.disabled=true;
       }

    };

     const enableboxes =() => {
       for (let box of boxes){
         box.disabled=false;
         box.innerHTML="";
       }

    };

     const showwinner= (winner)=> {
   msg.innerHTML = `Congratulations, winner is ${winner}`; 
   msgcontainer.classList.remove("hide");
   disableboxes();
     };

const checkwinner = ()=> {
   for ( let pattern of Winpatterns) {
     
         let pos1val= boxes[pattern[0]].innerHTML;
         let pos2val= boxes[pattern[1]].innerHTML;
         let pos3val= boxes[pattern[2]].innerHTML;

      if (pos1val !="" && pos2val!=""&& pos3val !="" ){
         if(pos1val===pos2val && pos2val===pos3val){
          console.log("winner",pos1val);
          showwinner(pos1val);
         }

      }

   }

};
resetBtn.addEventListener("click", reset);
newgamebtn.addEventListener("click", reset);