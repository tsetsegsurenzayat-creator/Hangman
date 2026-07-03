const hangmanContainer = document.getElementById("hangman-container");
const alphabet = document.getElementById("alphabet");
const randomWord = document.getElementById("random-word");
const failedguess= document.getElementById("failedguess");
const images= document.getElementById("images");
const restart= document.getElementById('restartbutton');
hangmanContainer.classList.add('hang')

const Usegnuud = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const randomwords = [
  "Buldruu",
  "Baldanchavgants",
  "Uhna",
  "Buusuntolgoi",
  "Buldgur",
  "Burjmaa",
  "Buus",
  "Uudam",
];

const randomNumber = Math.floor(Math.random() * randomwords.length);
const word = randomwords[randomNumber];
let clickedwords = [];
console.log(word);

let display = "";
for (let i = 0; i < word.length; i++) {
  display = display + "_ ";
}
randomWord.innerHTML = display;
let failed=0

function islose() {
    if(failed===7) {
        alert('ХОЖИГДЧИХЛОО СУГАА!')
        const losEl= document.createElement('div')
        losEl.innerHTML = 'lost'
        hangmanContainer.appendchild(losEl)
    }
    console.log('working')
}

function iswin() {
    if(randomWord.innerHTML.toLowerCase()===word.toLowerCase()){
        alert('ХОЖСОНД БАЯР ХҮРГЭЕ!')
    }
}

for (let i = 0; i < Usegnuud.length; i++) {
  const usegButton = document.createElement("button");
  usegButton.innerHTML = Usegnuud[i];

  usegButton.addEventListener("click", function () {
    usegButton.disabled=true
    clickedwords.push(Usegnuud[i]);
    islose()
    let displayLetter = "";

    if(word.toUpperCase().includes(Usegnuud[i])===false) {
       failed=failed+1
       failedguess.innerHTML=failed
       images.src=`./images/${failed}.jpg`
    }

    for (let j = 0; j < word.length; j++) {
      if (clickedwords.includes(word[j].toUpperCase())) {
        displayLetter = displayLetter + word[j];
        randomWord.innerHTML = displayLetter;
      } else {
        displayLetter = displayLetter + "_ ";
        randomWord.innerHTML = displayLetter;
      }
        if (failedguess===8) {
        alert('ХОЖИГДЧИХЛОО СУГАА!')
    }   if(clickedwords===word) {
        alert('ХОЖСОНД БАЯР ХҮРГЭЕ!')
    }
    iswin()
    }
  })
   
  alphabet.appendChild(usegButton)
}


restart.addEventListener('click', function (){
  window.location.reload()
})
