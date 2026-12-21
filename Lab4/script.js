// Problem 1

/* var img0 = document.images[0];
var i = 0;
var arr = ["images/1.jpg","images/2.jpg","images/3.jpg"]  

document.querySelectorAll("button")[0].onclick = function(){
    i++;
    if (i>=arr.length){ i = 0 }
    img0.src = arr[i]
}

document.querySelectorAll("button")[1].onclick = function(){
    i--;
    if (i<0){ i = arr.length - 1 }
    img0.src = arr[i]
}

var t
document.querySelectorAll("button")[2].onclick = function(){
   if(!t)
   {
        t = setInterval( function(){
        i++;
        if (i>=arr.length){ i = 0 }
        img0.src = arr[i]
        }, 1000);
   }
}

document.querySelectorAll("button")[3].onclick = function(){
   if(t)
   {
    clearInterval(t);
   }
   t = null;
} */


// Problem 2

var namee = document.createElement("input")
namee.setAttribute("placeholder", "Enter name")
document.body.append(namee)

var agee = document.createElement("input")
agee.setAttribute("placeholder", "Enter age")
document.body.append(agee)

var b1 = document.createElement("button")
b1.innerText = "Add"
document.body.append(b1)

var t = document.createElement("table")
t.setAttribute("border","2px")
t.setAttribute("width","100%")
var thead = document.createElement("thead")
var tr = document.createElement("tr")
var th1 = document.createElement("th")
var th2 = document.createElement("th")
var th3 = document.createElement("th")

th1.innerText = "Name"
th2.innerText = "Age"
th3.innerText = "Actions"
tr.append(th1,th2,th3)
thead.append(tr)
t.append(thead)
document.body.append(t)

var tbody = document.createElement("tbody")
t.append(tbody)

document.getElementsByTagName("button")[0].onclick = function(){
     var tr1 = document.createElement("tr")
     var td1 = document.createElement("td")
     var td2 = document.createElement("td")
     var td3 = document.createElement("td")

     td1.innerText = document.querySelectorAll("input")[0].value;
     td2.innerText = document.querySelectorAll("input")[1].value;

     var b2 = document.createElement("button")
     b2.innerText = "Edit"
     var b3 = document.createElement("button")
     b3.innerText = "Delete"
     b2.onclick = function () {
        var newName = prompt("Enter name:", td1.innerText);
        var newAge  = prompt("Enter age:", td2.innerText);
        if (newName) td1.innerText = newName;
        if (newAge)  td2.innerText = newAge;
     };

     b3.onclick = function () {
        tr1.remove();
     };

     td3.append(b2,b3)
     tr1.append(td1,td2,td3)
     tbody.append(tr1)
} 