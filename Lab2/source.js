/* var arr = [];
var x;
for (var i = 0; i<5;i++)
{
    x = prompt("Please Enter a value between 1 and 10: ")
    if (x>=1 && x<=10)
    {
        arr.push(x);
    }
    else{
        console.log("Invalid number")
    }
}
console.log("u've entered the values of" + " " + arr);

arr.sort(function (a,b){return b-a})
console.log("ur values after being sorted decending " + " " + arr);

arr.sort(function (a,b){return a-b})
console.log("ur values after being sorted ascending " + " " + arr);

 */


// =========================================================================

/* 
function check_me(a)
{
   for(var i = 0; i< a.length/2; i++) 
   {
    if (a.charAt(i) != a.charAt(a.length - i -1))
    {
        console.log("Not a palindrome")
        return ;

    }
   }
   console.log("The string is a palindrome") 
}
var x = prompt("Enter a string: ")
check_me(x) */


// =========================================================================


/* function exist(n, array, key)
{
    for (var i=0; i<n;i++)
    {
        if (array[i] == key)
        {
            console.log(i)
            return ; 
        }
        
    }
    console.log(-1)
}
var N = prompt("Please enter the size of the array")
var x
var arr = []
var key 
for (var i = 0; i < N; i++)
{
   x = prompt("Please enter a number: ") 
   arr.push(x)
}
key = prompt("Please enter the key you are looking for")
console.log(arr)
exist(N,arr,key) */


// =========================================================================


/* function rem_ove(array, index)
{
   array.splice(index,1)
   console.log(array);
} 

var N = prompt("Please enter the size of the array: ")
var arr = []
for (var i = 0; i < N; i++)
{
    var x = prompt("Please enter a number: ")
    arr.push(x)
}
var i = prompt("Please enter the index: ")
rem_ove(arr,i) */


// =========================================================================

function validate(number)
{
    var x = Math.floor(Math.random()* 10+1)
    console.log(x)
    if (x == number)
    {
        console.log("Good Work");
    }
    else{
        console.log("Not matched");
        
    }
}
var guess = prompt("please enter a number: ")
validate(guess)



