// ======= 1.1 =======
/* var hasNumber = /\d/;
do{
        var name = prompt("Enter you Name: ");

        //if

}while(!isNaN(name));

do{
        var phoneNumber = prompt("Enter your Phone Number: ");

        if(phoneNumber.trim() === "") {
                phoneNumber = "";
        }

}while(!isFinite(phoneNumber) || phoneNumber.length!=8)

const regxMobile = RegExp("^(010|011|012|015)\\d{8}$")
do{
        var mobileNumber = prompt("Enter your Mobile Number: ");
}while(!regxMobile.test(mobileNumber));



const regxEmail = RegExp("^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.com$") // min 2 chars
do{
       var email = prompt("Enter your Email: ");
}while(!regxEmail.test(email)); */


// ======= 1.2 =======
/* var caseSens = false;
do{
        var answer = prompt("Do you wanna it case senstice? put yes or no");
        answer = answer.trim();

        switch(answer){
                case 'y': caseSens = true; break;
                case 'n': caseSens = false; break;
                case 'yes': caseSens = true; break;
                case 'no': caseSens = false; break;
                default: alert("Invalid Input"); break;
        }

}while(answer != 'y' && answer != 'n' && answer != 'yes' && answer != 'no');


const word = prompt("Enter a word to check if it's a palindrome: ");

if(caseSens){
        var revWord = word.split('').reverse().join('');

        if(word !== revWord){
                confirm("The word " + word + " is not a palindrome.");
        }
        else{
                confirm("The word " + word + " is a palindrome.");
        }
}
else{
        var revWord = word.split('').reverse().join('').toLowerCase(); // abcab

        if(word.toLowerCase() !== revWord){
                confirm("The word " + word + " is not a palindrome.");
        }
        else{
                confirm("The word " + word + " is a palindrome.");
        }
} */







// ======== 2 ========
/* do{
        var r = prompt("Enter Radius of the circule: ");
}while(!isFinite(r) || r < 0);

var area = Math.PI * Math.pow(Number(r), 2);
confirm("Total Area of the Circule:  " + area);

do{
        var num = prompt("Enter a value to calculate Square Root: ");
}while(!isFinite(num) || num < 0);

var sqrt = Math.sqrt(Number(num));
confirm("Square Root of is:  " + sqrt); */


// ======== 3.1 ========
/* var arr = [];
var num = "bla bla";
for(var i = 0; i < 3; i++){
        do{
                var num = prompt("Put a Number: ");
                if(num === null || num.trim() === "" || num.includes(" ")){
                        num = "bla bla";
                }

        }while(!isFinite(num));

        arr.push(Number(num));
}

var sum = 0;
var mult = 1;
var div = arr[0]*arr[0];
for(var i = 0; i < 3; i++){
        sum += arr[i];
        mult *= arr[i];
        div = div/arr[i]; // arr[0]/arr[1]/arr[1];
}
confirm("Sum:  " + sum + '\n' +
        "Mult:  " + mult + '\n'+
        "div:  " + div 
); */



// ======== 4.1 ========
function takesTwo(x, y){

        if(arguments.length != 2)
                throw new Error("Function takes only two parameters");
}
takesTwo(2, 3);
//takesTwo(1);

// ======== 4.2 ========
function revArray(){
        var arr = [];
        //Array.from(arguments);

        for(var i = 0; i < arguments.length; i++)
                arr.push(arguments[i]);

        return arr.reverse();
}

console.log(revArray(1, 2, 3, 4));

// ======== 4.3 ========
function addValues(){
        var sum = 0;

        
        for(var i = 0; i < arguments.length; i++){
                
                if(!isFinite(arguments[i]))
                        throw new Error("Arguments must be all Numbers");
                
                sum += arguments[i];
        }

        return sum;
}
console.log(addValues(1, 2, 3, 4));
//console.log(addValues(1, 2, "Hashim", 4));

// ======== 4.4 ========
var regxDate = RegExp("^(0[1-9]|[12][0-9]|3[01])/(0[1-9]|1[0-2])/\\d{4}$");

do {

  var date = prompt("Put a valid date: ");

} while (!regxDate.test(date));

const arr = date.split('/');


var dateObj = new Date(Number(arr[2]), Number(arr[1]), Number(arr[0]));
console.log(dateObj);
console.log(dateObj.getDay());
var dayes = ["Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
console.log(dayes[dateObj.getDay()]);
confirm("Days is:  " + dayes[dateObj.getDay()]);

console.log(dateObj.getDate(date));
