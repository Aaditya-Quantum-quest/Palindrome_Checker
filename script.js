


let button = document.querySelector(".input");

button.addEventListener('click', () => {
    let string = document.querySelector("#check").value.toUpperCase().trim();
    let reversed_string = "";
    if (string == '') {
        alert("Error, Enter something");
    }
    else {

        for (let i = string.length - 1; i >= 0; i--) {
            reversed_string += string.charAt(i);
        }

        if (string === reversed_string) {
            document.querySelector("#check").value = "Yes";
        } else {
            document.querySelector("#check").value = "No";
        }
    }
});