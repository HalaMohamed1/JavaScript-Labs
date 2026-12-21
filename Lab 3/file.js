// Problem 1 

/* setInterval(function() {
   var d = new Date().toLocaleTimeString()
   console.log(d);
   document.title = d;
},1000)
 */

// Problem 2 

/* var x = prompt("Enter a countdown number: ")
if (x > 0)
{
    console.log("Countdown started");
    var i = x;
    var id = setInterval(function() {
        if (i === 0)
        {
            alert("Time is up")
            clearInterval(id)
            return;
        }
        console.log(i);
        i--;
    }, 1000);
}
else{
    console.log("Enter a positive number");
} */

// Problem 3

/* function opennnn()
{
    open("https://www.linkedin.com/", "_blank" , "height = 800, width = 800")
} */

// Problem 4    

    function opennnn() {
      window.open("second.html", "_blank", "height=400,width=800");
    }
    function delayedOpen() {
      setTimeout(opennnn, 3000);
    }

// Problem 5

/* var students = [
   {name: "Hala", degree : 95},
   {name: "Remonda", degree :97},
   {name: "Laila", degree: 70}
] 

for (var i = 0; i < students.length; i++) {
  if (students[i].degree >= 90 && students[i].degree <= 100) {
    console.log(students[i].name);
  }
}

students.push({name: "Noha", degree : 40})
for(var i = 0;i<students.length;i++)
{
    console.log(students[i])
}
students.pop()
for(var i = 0;i<students.length;i++)
{
    console.log(students[i])
}
 */