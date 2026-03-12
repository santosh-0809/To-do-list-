const ib = document.getElementById("ib");
const lc = document.getElementById("lc");

function addtask(){
    if(ib.value.trim() === ''){
        alert("You must write something!");
    } 
    else{
        let li = document.createElement("li");
        li.innerHTML = ib.value;
        lc.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
    ib.value="";
    saveData();
}

lc.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("ck");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData(){
    localStorage.setItem("data", lc.innerHTML);
}
function showTask(){
    lc.innerHTML = localStorage.getItem("data");
}
showTask();