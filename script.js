let btn = document.querySelector(".card button");
let h2 = document.querySelector("h2");
let num = 0;


btn.addEventListener("click", function () {
    if (num === 0) {
        h2.innerHTML = "friends"
        h2.style.color = "green"
        btn.innerHTML = "remove friend"
        num = num + 1
        console.log(num)
    }else{
        h2.innerHTML="stranger"
        h2.style.color = "red"
        btn.innerHTML = `add friend <i class="ri-user-add-line"></i>`
        num = 0
    }
})