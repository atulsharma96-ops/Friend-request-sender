let btn = document.querySelector("button");
let h5 = document.querySelector("h5");

let checkVal = 0;


btn.addEventListener("click", function () {
    if (checkVal == 0) {
        h5.innerHTML = "Friends";
        h5.style.color = "#006400";
        btn.innerHTML = "Remove Friend"
        checkVal = 1;
    }
    else {
        btn.innerHTML = "Add Friend";
        h5.innerHTML = "Stranger";
        h5.style.color = "red";
        checkVal = 0;
    }

})
