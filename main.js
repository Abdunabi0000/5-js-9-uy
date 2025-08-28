let name = prompt("Ismingizni kiriting")
let surname = prompt("Familiyangizni kiriting")
let age = prompt("Yoshingizni kiriting")

let fullname = prompt("ismingiz katta harid yoki kichikiligni tanglang \n 1)katta \n 2)kichik")
if (fullname == 1) {
    name = name.toUpperCase()
    surname = surname.toUpperCase()
    age = age.toUpperCase()
} else {
    name = name.toLowerCase()
    surname = surname.toLowerCase()
    age = age.toLowerCase()
}

document.getElementById("name").innerHTML = name
document.getElementById("surname").innerHTML = surname
document.getElementById("age").innerHTML = age