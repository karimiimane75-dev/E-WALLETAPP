const Loginbtn=document.getElementById("Loginbtn");
Loginbtn.addEventListener("click",handllogin);

function handllogin(){
    Loginbtn.textContent="loading...";
    setTimeout(()=>{
        window.location.href="/src/View/login.html";
    },2000);
}