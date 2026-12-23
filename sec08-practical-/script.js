let studentName = "Ali";
let mark = 72;
console.log(studentName)
console.log(mark)

let marks = 40;

if(marks >= 90){
    console.log("Grade A")
}


else if(marks >= 80){
    console.log("Grade B")
}

else if(marks >= 70){
    console.log("Grade C")
}

else{
    console.log("failed")
}


for(let i = 1; i <= 10 ; i++){
    console.log(i)
}


function add(a,b){
    return a+b;
}

let addition = add(20,40)
console.log(addition)





let title = document.getElementById("title")
let changebtn = document.getElementById("changebtn")
let msg = document.getElementById("msg")
let nameinput = document.getElementById("nameinput")
let greetbtn = document.getElementById("greetbtn")

changebtn.addEventListener("click",function(){
    document.getElementById("title").innerText = "welcome to web developement";
    document.getElementById("title").style.color = "blue"
    document.getElementById("msg").textContent = "button is clicked"
})

greetbtn.addEventListener("click",function(){
    document.getElementById("msg").innerText = "hello sara"
})
