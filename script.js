function registerUser(event){
event.preventDefault();
let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;
let user={name:name,email:email,password:password};
localStorage.setItem("budgetUser",JSON.stringify(user));
document.getElementById("registerMessage").innerHTML="Registration successful!";
document.getElementById("registerMessage").style.color="green";
setTimeout(function(){
window.location.href="index.html";
},1000);
}

function loginUser(event){
event.preventDefault();
let username=document.getElementById("loginUsername").value;
let password=document.getElementById("loginPassword").value;
let storedUser=localStorage.getItem("budgetUser");

if(storedUser===null){
document.getElementById("message").innerHTML="Please register first.";
document.getElementById("message").style.color="red";
return;
}

let user=JSON.parse(storedUser);

if(username===user.name&&password===user.password){
localStorage.setItem("budgetLoggedUser",user.name);
window.location.href="home.html";
}else{
document.getElementById("message").innerHTML="Invalid username or password.";
document.getElementById("message").style.color="red";
}
}

let transactions=JSON.parse(localStorage.getItem("budgetTransactions"))||[];

function loadHome(){
let username=localStorage.getItem("budgetLoggedUser");

if(!username){
window.location.href="index.html";
return;
}

document.getElementById("displayUsername").innerText=username;
displayTransactions();
}

function addIncome(){
let type=document.getElementById("incomeType").value;
let amount=Number(document.getElementById("incomeAmount").value);

if(type===""||amount<=0){
alert("Enter valid income details.");
return;
}

transactions.push({
type:type,
amount:amount,
category:"income"
});

saveTransactions();

document.getElementById("incomeType").value="";
document.getElementById("incomeAmount").value="";

displayTransactions();
}

function addExpense(){
let type=document.getElementById("expenseType").value;
let amount=Number(document.getElementById("expenseAmount").value);

if(type===""||amount<=0){
alert("Enter valid expense details.");
return;
}

transactions.push({
type:type,
amount:amount,
category:"expense"
});

saveTransactions();

document.getElementById("expenseType").value="";
document.getElementById("expenseAmount").value="";

displayTransactions();
}

function displayTransactions(){
let list=document.getElementById("transactionList");

if(!list)return;

list.innerHTML="";

let totalIncome=0;
let totalExpense=0;

if(transactions.length===0){
list.innerHTML='<div class="empty">No transactions yet.</div>';
}

transactions.forEach(function(item){
if(item.category==="income"){
totalIncome+=item.amount;
}else{
totalExpense+=item.amount;
}

let div=document.createElement("div");

div.className="transaction "+(item.category==="income"?"income-item":"expense-item");

div.innerHTML=`
<div>
<div class="transaction-name">${item.type}</div>
<div class="transaction-type">${item.category}</div>
</div>
<div class="transaction-amount">
${item.category==="income"?"+ ₹ ":"- ₹ "}${item.amount}
</div>
`;

list.appendChild(div);
});

let balance=totalIncome-totalExpense;

document.getElementById("balance").innerText=balance;
document.getElementById("totalIncome").innerText=totalIncome;
document.getElementById("totalExpense").innerText=totalExpense;
document.getElementById("remaining").innerText=balance;

let progress=0;

if(totalIncome>0){
progress=(totalExpense/totalIncome)*100;

if(progress>100){
progress=100;
}
}

document.getElementById("budgetProgress").style.width=progress+"%";
}

function saveTransactions(){
localStorage.setItem("budgetTransactions",JSON.stringify(transactions));
}

function clearAll(){
if(confirm("Are you sure you want to clear all transactions?")){
transactions=[];
saveTransactions();
displayTransactions();
}
}

function logoutUser(){
localStorage.removeItem("budgetLoggedUser");
window.location.href="index.html";
}

if(window.location.pathname.includes("home.html")){
loadHome();
}