
function addUser() {
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let email = document.getElementById("email").value.trim();


    if (name === "" || age === "" || email === "") {
        alert("All fields are required");
        return;
    }


    if (!/^[a-zA-Z ]+$/.test(name)) {
        alert("Name must contain letters only");
        return;
    }


    if (isNaN(age) || age <= 0) {
        alert("Age must be a positive number");
        return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        alert("Invalid email format");
        return;
    }


    let table = document.getElementById("dataTable");
    let row = table.insertRow();

    row.insertCell(0).innerText = name;
    row.insertCell(1).innerText = age;
    row.insertCell(2).innerText = email;


    document.getElementById("userForm").reset();
}
