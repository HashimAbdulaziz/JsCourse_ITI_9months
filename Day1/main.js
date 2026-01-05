// 1




/* ==== 2 ==== */
/* const message = prompt("Enter a Message");
for(let i = 1; i <= 6; i++)
        document.writeln("<h",i,">", message, "</h", i,">"); */




/* ==== 3 ==== */
/* let sum = 0;
let n = 1;

do{
        n = prompt("Enter a number");

        if(n === null || n === "") continue;

        if(isFinite(n)){
                n = Number(n);
                sum += n;
        }
               


}while(n !== 0 && sum < 100);

confirm("The Sum Is: " + sum);
console.log(sum);  */



/* ==== 4 ==== */
let Name;
do{
        Name = prompt("Enter you Name: ");

}while(!isNaN(Name))


let birthYear = "sadsad";
do {
    birthYear = prompt("Enter your Birth Year:");

    if (birthYear === null || birthYear === "") {
        birthYear = "sadsda";
        continue;
    }

} while (isNaN(birthYear) || Number(birthYear) >= 2010);


let Age = 2026 - Number(birthYear);

confirm("Name: " + Name + "\n" +
        "Birth Year: " + birthYear + "\n" +
        "Age: " + Age
);






