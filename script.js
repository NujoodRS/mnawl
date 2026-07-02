// ======================================
// Minwal AI System
// ======================================

// الصفحات

const pages = document.querySelectorAll(".page");

function showPage(pageId){

pages.forEach(page=>{

page.classList.remove("active-page");

});

document.getElementById(pageId).classList.add("active-page");

}

// ======================================
// بيانات العمليات
// ======================================

let transactions = [

{
merchant:"Amazon",
amount:870,
city:"الرياض",
hour:22,
status:"مشبوهة"
},

{
merchant:"Jarir",
amount:220,
city:"جدة",
hour:15,
status:"طبيعية"
},

{
merchant:"Netflix",
amount:49,
city:"اشتراك",
hour:2,
status:"متكرر"
}

];

// ======================================
// فتح صفحة التحليل
// ======================================

function openAnalysis(amount,merchant,city){

showPage("analysis");

document.getElementById("merchantName").innerHTML=merchant;

document.getElementById("amountValue").innerHTML=amount+" ريال";

document.getElementById("cityValue").innerHTML=city;

const hour=new Date().getHours();

document.getElementById("timeValue").innerHTML=
hour+":00";

analyzeTransaction(amount,merchant,city,hour);

}

// ======================================
// تحليل العملية
// ======================================

function analyzeTransaction(amount,merchant,city,hour){

let risk=0;

let reasons=[];

// مبلغ مرتفع

if(amount>=800){

risk+=35;

reasons.push("المبلغ أعلى من متوسط إنفاقك.");

}

// وقت متأخر

if(hour>=23 || hour<=5){

risk+=20;

reasons.push("تمت العملية في وقت غير معتاد.");

}

// متجر غير معتاد

const trusted=[
"Jarir",
"Panda",
"STC Pay",
"Apple"
];

if(!trusted.includes(merchant)){

risk+=25;

reasons.push("المتجر غير موجود في القائمة البيضاء.");

}

// مبلغ صغير متكرر

if(amount<100){

risk+=15;

reasons.push("قد يكون اشتراكاً شهرياً متكرراً.");

}

// مدينة مختلفة

if(city!=="الرياض"){

risk+=10;

reasons.push("تم تنفيذ العملية خارج المدينة المعتادة.");

}

if(risk>100){

risk=100;

}

displayAnalysis(risk,reasons);

}

// ======================================
// عرض النتيجة
// ======================================

function displayAnalysis(risk,reasons){

document.getElementById("riskPercent").innerHTML=

risk+"%";

const circle=document.getElementById("riskCircle");

const status=document.getElementById("riskStatus");

if(risk<30){

circle.style.background=
"linear-gradient(135deg,#22C55E,#16A34A)";

status.innerHTML="منخفضة";

}

else if(risk<70){

circle.style.background=
"linear-gradient(135deg,#F59E0B,#F97316)";

status.innerHTML="متوسطة";

}

else{

circle.style.background=
"linear-gradient(135deg,#DC2626,#EF4444)";

status.innerHTML="مرتفعة";

}

const list=document.getElementById("reasonList");

list.innerHTML="";

reasons.forEach(item=>{

list.innerHTML+=`<li>${item}</li>`;

});

generateRecommendation(risk);

}
// ======================================
// إنشاء التوصية
// ======================================

function generateRecommendation(risk){

const recommendation =
document.getElementById("recommendation");

if(risk<30){

recommendation.innerHTML=
"✅ العملية تبدو طبيعية ولا تحتاج إلى أي إجراء.";

}

else if(risk<70){

recommendation.innerHTML=
"⚠️ يوصى بمراجعة العملية والتأكد من أنك قمت بها.";

}

else{

recommendation.innerHTML=
"🚨 ننصح بإيقاف البطاقة مؤقتاً والتواصل مع البنك إذا لم تكن هذه العملية منك.";

}

}

// ======================================
// تأكيد العملية
// ======================================

function confirmTransaction(){

alert("✅ تم تأكيد العملية.");

const safe =
document.getElementById("safeTransactions");

safe.innerHTML =
parseInt(safe.innerHTML)+1;

showPage("dashboard");

}

// ======================================
// الإبلاغ عن العملية
// ======================================

function reportTransaction(){

alert("🚨 تم إرسال البلاغ وسيتم تحديث النظام.");

const fraud =
document.getElementById("fraudTransactions");

fraud.innerHTML =
parseInt(fraud.innerHTML)+1;

showPage("alerts");

}

// ======================================
// اكتشاف الاشتراكات
// ======================================

function detectSubscriptions(){

let subscriptions=[];

transactions.forEach(item=>{

if(item.amount<=100){

subscriptions.push(item);

}

});

return subscriptions;

}

// ======================================
// اقتراحات توفير المال
// ======================================

function savingSuggestions(){

let suggestions=[];

const total=transactions.reduce(
(sum,item)=>sum+item.amount,0
);

if(total>3000){

suggestions.push(
"تقليل الإنفاق الشهري."
);

}

if(detectSubscriptions().length>2){

suggestions.push(
"إلغاء الاشتراكات غير المستخدمة."
);

}

suggestions.push(
"تحديد ميزانية أسبوعية."
);

return suggestions;

}

// ======================================
// تحديث لوحة التحكم
// ======================================

function updateDashboard(){

document.getElementById("totalTransactions").innerHTML =
transactions.length;

document.getElementById("subscriptionsCount").innerHTML =
detectSubscriptions().length;

}

// ======================================
// إنشاء الرسوم البيانية
// ======================================

window.onload=function(){

updateDashboard();

new Chart(document.getElementById("expenseChart"),{

type:"bar",

data:{

labels:[
"يناير",
"فبراير",
"مارس",
"أبريل",
"مايو",
"يونيو"
],

datasets:[{

label:"الإنفاق",

data:[
2200,
2600,
3100,
2800,
3400,
2900
]

}]

}

});

new Chart(document.getElementById("riskChart"),{

type:"doughnut",

data:{

labels:[
"سليم",
"مشبوه"
],

datasets:[{

data:[
145,
7
]

}]

}

});

new Chart(document.getElementById("forecastChart"),{

type:"line",

data:{

labels:[
"الأسبوع1",
"الأسبوع2",
"الأسبوع3",
"الأسبوع4"
],

datasets:[{

label:"التوقع",

data:[
2500,
2700,
2900,
3100
]

}]

}

});

new Chart(document.getElementById("categoryChart"),{

type:"pie",

data:{

labels:[
"مطاعم",
"تسوق",
"اشتراكات",
"وقود",
"أخرى"
],

datasets:[{

data:[
35,
25,
10,
15,
15
]

}]

}

});

};
// ======================================
// سبب الاشتباه
// تحليل نمط الإنفاق
// ======================================

function getAverage(){

if(transactions.length===0){

return 0;

}

let total=0;

transactions.forEach(item=>{

total+=item.amount;

});

return total/transactions.length;

}

// ======================================
// تحليل العملية مقارنة بتاريخ المستخدم
// ======================================

function analyzeSpendingPattern(){

const average=getAverage();

const lastTransaction=
transactions[transactions.length-1];

let risk=0;

let reasons=[];

// مقارنة المبلغ بالمتوسط

if(lastTransaction.amount>average*3){

risk+=35;

reasons.push("المبلغ أعلى من متوسط إنفاق المستخدم.");

}

// عملية صغيرة متكررة

if(lastTransaction.amount<100){

risk+=15;

reasons.push("قد تكون اشتراكاً متكرراً.");

}

// وقت غير معتاد

if(lastTransaction.hour>=23||

lastTransaction.hour<=5){

risk+=20;

reasons.push("تمت العملية في وقت غير معتاد.");

}

// متجر جديد

const previous=

transactions.filter(t=>t.merchant===lastTransaction.merchant);

if(previous.length<=1){

risk+=15;

reasons.push("أول عملية تقريباً مع هذا المتجر.");

}

// مدينة مختلفة

const homeCity="الرياض";

if(lastTransaction.city!==homeCity){

risk+=15;

reasons.push("تمت العملية خارج المدينة المعتادة.");

}

if(risk>100){

risk=100;

}

displayAnalysis(risk,reasons);

}

// ======================================
// إضافة عملية جديدة
// ======================================

function addTransaction(

merchant,

amount,

city,

hour

){

transactions.push({

merchant,

amount,

city,

hour,

status:"جديدة"

});

updateDashboard();

analyzeSpendingPattern();

}

// ======================================
// محاكاة Demo
// ======================================

function runDemo(){

addTransaction(

"Unknown Merchant",

1250,

"جدة",

2

);

}

// ======================================
// مؤشرات الأداء
// ======================================

const AIModel={

accuracy:96.2,

precision:95.4,

recall:94.8,

f1:95.1

};

console.log("Model Performance");

console.table(AIModel);

// ======================================
// تحديث البيانات كل دقيقة
// ======================================

setInterval(()=>{

updateDashboard();

},60000);

// ======================================
// تشغيل النظام
// ======================================

window.addEventListener("load",()=>{

updateDashboard();

console.log("Minwal AI Started");

});
function startSystem(){

document.getElementById("welcomeScreen").style.display="none";

}

function connectBank(){

alert("تم ربط الحساب البنكي بنجاح.");

document.getElementById("welcomeScreen").style.display="none";

}
function showLogin(){

document.getElementById("loginModal").style.display="flex";

}

function closeLogin(){

document.getElementById("loginModal").style.display="none";

}

function login(){

const password=document.getElementById("password").value;

if(password==="1234"){

document.getElementById("loginModal").style.display="none";

document.getElementById("welcomeScreen").style.display="none";

}else{

alert("الرقم السري غير صحيح");

}

}