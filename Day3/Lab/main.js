
// ===== 1 (Call Back Function) =====
/* var arr = [];
for(var i = 0; i < 5; i++){
        do{
                var num = prompt("Enter a number: ");

                if(num === null || num.trim() === "" || num.includes(" "))
                        num = "invalid";

        }while(!isFinite(num));

        arr[i] = num;
}
var orgArr = arr.slice();

arr.sort(function(a, b){
        return a-b;
});

confirm("Array: " + orgArr + '\n' +
        "Sorted Ascending Array: " + arr + '\n' +
        "Sorted Descending Array: " + arr.reverse()
);
console.log(orgArr);
console.log(arr);
console.log(arr.reverse()); */


// ==== 2 (DOM) =====
do{
        var num = prompt("Enter no.of Persons: ");

        if(num === null || num.trim() === "" || num.includes(" "))
                num = "invalid";

}while(!isFinite(num));

var persons = [];
var hasNumber = /\d/;
for(var i = 0; i < num; i++){
     
        do{
                var userName = prompt(`Enter user ${i+1} Name: `);

                if(userName === null || userName.trim() === "" || hasNumber.test(userName))
                        userName = 5;

        }while(isFinite(userName));
        
        
        do{
                var userAge = prompt(`Enter user ${i+1} Age: `);

                if(userAge === null || userAge.trim() === "" || userAge.includes(" "))
                        userAge = "invalid";

        }while(!isFinite(userAge));

        persons[i] = {name: userName, age: userAge};
}


// <body>  <table> <thead> <tr> <th></th> </tr> </thead> </table>  </body>
const table = document.createElement("table");
table.border = "1";

const thead = document.createElement("thead");

// Create tr for Name | Age
var tr = document.createElement("tr");

// Create th for Name
var th = document.createElement("th");
th.textContent = "Name";


tr.appendChild(th);
thead.appendChild(tr);
table.appendChild(thead);
document.body.appendChild(table);


// Create th for Age
var th = document.createElement("th");
th.textContent = "Age";

tr.appendChild(th);
thead.appendChild(tr);
table.appendChild(thead);
document.body.appendChild(table);


const tbody = document.createElement("tbody");

 for(const person of persons){
        var tr = document.createElement("tr");

        var td1 = document.createElement("td");
        td1.textContent = person.name;

        var td2 = document.createElement("td");
        td2.textContent = person.age;


        tr.appendChild(td1);
        tr.appendChild(td2);
        tbody.appendChild(tr);
        table.appendChild(tbody);        
}

document.body.appendChild(table);



