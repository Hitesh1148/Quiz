let showName = ()=>
{
    let s1 = localStorage.getItem("naam");
    console.log(s1);
    let playerbox = document.getElementById("playerbox")
    playerbox.innerText = "Player: "+s1;
    
}
showName();

let a1 = [];
let current ;
let index = 0;


let questionbox = document.getElementById("question");
let optionbox = document.getElementById("options");
let nxt = document.getElementById("next-btn");
let scoretag = document.getElementById("score");

let loadArray =  async ()=>     // async
{
    a1 = await fetch("./quiz.json");  //await work is this will  wait till json array come in a1 
    a1 = await a1.json();       //  .json() it will  return array 

    showQuestion();
}

let showQuestion = ()=>
{
    console.log(a1);
    current = a1[index];

    questionbox.innerText = current.question;
    current.options.forEach(
        (str , i)=>
        {
            let b1 = document.createElement("button");  // create html tag 
            b1.innerText = str; 
            b1.classList.add("option-btn"); // add class to html tag
            b1.addEventListener("click",  // addEventListerner ka kam hai  kab  karna hai aur kya karna hai 
                ()=>
                {
                    checkAnswer(i);
                }
            )
            optionbox.appendChild(b1);
        }
    );
}
loadArray();

let nextQuestion = ()=>
{
    index++ ;
    optionbox.innerHTML = " "; // kill previous child
    if (index === a1.length)  // index ko increment array se jyda nhi kar sakte 
    {
        questionbox.innerText = "Quiz Completed";
        nxt.style.display = "None";
        return;
    }
    showQuestion();
}
let score=0;
let checkAnswer = (i)=>
{
    if(i === current.correct)
    {
        score++;
        scoretag.innerText = "Score : "+score;
    }
    let buttonArray =document.querySelectorAll(".option-btn");  // jobhi condition di hogi un sabko khich ke leke ayega 
    buttonArray.forEach(
        (btn , i )=>
        {
            btn.disabled = true ;   // ek bar select kiya toh phirse select na kar paye
            if(i === current.correct)
            {
                btn.style.backgroundColor = "green";
                return;

            }
            btn.style.backgroundColor = "red";
            
        }
    );
}