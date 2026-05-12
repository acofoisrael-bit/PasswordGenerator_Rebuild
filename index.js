const generate = document.getElementById("generate-btn")
const characters = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M",
    "N","O","P","Q","R","S","T","U","V","W","X","Y","Z",

    "a","b","c","d","e","f","g","h","i","j","k","l","m",
    "n","o","p","q","r","s","t","u","v","w","x","y","z",

    "0","1","2","3","4","5","6","7","8","9",

    "!","@","#","$","%","^","&","*","(",")",
    "-","_","=","+",
    "[","]","{","}",
    ";",":",
    "'","\"",
    ",","<",".",">",
    "/","?",
    "\\","|",
    "`","~"
]
let firstPassword=document.getElementById("password-one")
let secondPassword=document.getElementById("password-two")
generate.addEventListener ("click", function(){
    firstPassword.textContent=generatePassword()
    secondPassword.textContent=generatePassword() 
}
)
function getRandomCharacter(){
   let randomIndex = Math.floor(Math.random() * characters.length)
   return characters[randomIndex]
}
function generatePassword(){
    let password=""
    for (let i=0; i<15; i++){
       password += getRandomCharacter()
    }
   return password
}
const copyBtn1=document.getElementById("copy-btn1")
const copyBtn2=document.getElementById("copy-btn2")
copyBtn1.addEventListener("click", function(){
    if(firstPassword.textContent !== ""){
    navigator.clipboard.writeText(firstPassword.textContent)}
    console.log("copied")
})
copyBtn2.addEventListener("click", function(){
    if(secondPassword.textContent !== ""){
    navigator.clipboard.writeText(secondPassword.textContent)}
    console.log("copied")
})