/* var first_name= prompt("Enter your first name: ")
var last_name = prompt("Enter your last name: ")
confirm("Is this your full name?")
var address = prompt("Enter your address: ")
confirm("Welcome" + " " +  first_name + " " + last_name + " " + "lives in" + " " + address) */


/* 
var x = Number(prompt("Enter the first number: "))
var y = Number(prompt("Enter the second number: "))
var z = Number(prompt("Enter the third number: "))
var max = 0
var a = [x,y,z]
for(var i=0;i<3;i++)
{
    if (a[i]>max)
       max = a[i]
}
console.log(max)

 */





/* 
for (var i = 1; i <= 6; i++) {
    document.write("<h" + i + "> This is header number " + i + "</h" + i + ">");
} */


/* 
var x = prompt("Enter your name please:");
while (x === "" || x === null || !isNaN(x)) {
    x = prompt("Invalid! Please enter a valid name:");
}

var year = prompt("Enter your birth year:");
var count = 0;

while ((year === "" || year === null || isNaN(year) || Number(year) >= 2010) && count < 3) {
    year = prompt("Invalid birth year! Enter again:");
    count++;
}

if (year !== null && year !== "" && !isNaN(year) && Number(year) < 2010) {
    var age = new Date().getFullYear() - Number(year);

    document.write("<h3>Name: " + x + "</h3>");
    document.write("<h3>Birth year: " + year + "</h3>");
    document.write("<h3>Age: " + age + "</h3>");
} */


var x = 5; 
console.log(x); 
console.log(y); 
var y = 7; 
