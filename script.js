let istatus = document.querySelector("h3");

let addbtn = document.querySelector("#add");

var check = 0

addbtn.addEventListener("click", function () {
    if (check == 0) {
        istatus.innerHTML = "friends"
        istatus.style.color = "green"
        addbtn.innerHTML = "remove friend"
        check = 1
    } else {
        istatus.innerHTML = "stranger"
        istatus.style.color = "red"
        addbtn.innerHTML = "add friend"
        check = 0
    }
});

