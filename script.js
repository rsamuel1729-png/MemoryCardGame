const emojis = [
    "🍎","🍌","🍇","🍒",
    "🍍","🥝","🍉","🍓"
];

let cards = [...emojis,...emojis];
cards.sort(()=>Math.random()-0.5);

const board = document.getElementById("board");
const status = document.getElementById("status");

let firstCard = null;
let secondCard = null;
let lock = false;
let matched = 0;

cards.forEach((emoji,index)=>{
    const card = document.createElement("div");
    card.className="card";
    card.dataset.value=emoji;
    card.dataset.index=index;
    card.innerHTML="?";

    card.addEventListener("click",flipCard);

    board.appendChild(card);
});

function flipCard(){

    if(lock) return;
    if(this.classList.contains("flipped")) return;
    if(this.classList.contains("matched")) return;

    this.classList.add("flipped");
    this.innerHTML=this.dataset.value;

    if(firstCard==null){
        firstCard=this;
        return;
    }

    secondCard=this;
    lock=true;

    if(firstCard.dataset.value===secondCard.dataset.value){

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matched++;

        reset();

        if(matched===8){
            status.innerHTML="🎉 You Won!";
        }

    }else{

        setTimeout(()=>{

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.innerHTML="?";
            secondCard.innerHTML="?";

            reset();

        },800);
    }
}

function reset(){
    firstCard=null;
    secondCard=null;
    lock=false;
}