var img = document.querySelector("img");
//console.log(img);
img.style.position = "fixed";
img.style.right = "0px";
img.style.top = "0px";

var anotherImg = img.cloneNode(true);
anotherImg.style.position = "fixed";
anotherImg.style.left = "0px";
anotherImg.style.bottom = "0px";

anotherImg.style.top = "auto";  // reset cloned value
anotherImg.style.right = "auto"; 

document.body.appendChild(anotherImg);


var list = document.getElementById("nav");
//console.log(list);

list.style.position = "fixed";
list.style.top = "50%";
list.style.left = "50%";
list.style.transform = "translate(-50%,-50%)";

list.style.listStyleType = "circle";
