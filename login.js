import { findUser } from "../Model/data.js";
const inputmail=document.getElementById("mail");
const inputpassword=document.getElementById("password");
const result=document.getElementById("result");
const submitbtn=document.getElementById("submitbtn");

submitbtn.addEventListener("click",handlsubmit);

let user=null;

function handlsubmit(){    
    result.textContent="Verification...!";
    let email=inputmail.value;
    let password=inputpassword.value;
   
    if(!email || !password){
      setTimeout(()=>{
            result.textContent="Email ou Password incorrect!";
            result.style.color="red";
      },2000);
        
    } 
    else{
        user=findUser(email,password);
        if(!user){
            setTimeout(()=>{
                result.textContent="Email ou Password incorrect!";
                result.style.color="red";
            },2000);
        }
        else{
            sessionStorage.setItem("currentUser",JSON.stringify(user));
            setTimeout(()=>{
                result.textContent="success";
                result.style.color="green";
                window.location.href="/src/View/dashboard.html";
            },2000); 
        }
    }
    
}
