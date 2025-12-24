const welcomeMessage=document.getElementById("welcome_message");
const balance=document.getElementById("balance");
const btntransferer=document.getElementById("transferer");
const btnpayer=document.getElementById("payer");
const btnrecharger=document.getElementById("recharger");
const Transactions=document.getElementById("transactions");

const currentUser=JSON.parse(sessionStorage.getItem("currentUser"));

welcomeMessage.textContent="Bienvenue "+currentUser.name;
balance.textContent=currentUser.balance+" MAD";
for(let item of currentUser.transactions){
    
    const tr=document.createElement("tr");
    const td1=document.createElement("td");
    const td2=document.createElement("td");
    const td3=document.createElement("td");
    const td4=document.createElement("td");
    td1.innerText=item.date;
    tr.appendChild(td1);
    Transactions.appendChild(tr);

    td2.innerText=item.description;
    tr.appendChild(td2);
    Transactions.appendChild(tr);

    td3.innerText=item.type;
    tr.appendChild(td3);
    Transactions.appendChild(tr);

    td4.innerText=item.montant;
    tr.appendChild(td4);
    Transactions.appendChild(tr);

   
   
}
