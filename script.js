let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let string = "";

let arr = Array.from(buttons); // Typo: was 'button' instead of 'buttons'

arr.forEach(button => {
    button.addEventListener('click', (e) => {  // Typo: 'addEventlistener' -> 'addEventListener'
        let value = e.target.innerText; // Typo: 'innertHTML' and 'innerHTMl' -> 'innerText'

        if (value === '=') {
            try {
                string = eval(string);
            } catch {
                string = "Error";
            }
            input.value = string;
        } else if (value === 'AC') {
            string = "";
            input.value = string;
        } else if (value === 'DEL') {
            string = string.slice(0, -1);
            input.value = string;
        } else {
            string += value;
            input.value = string;
        }
    });
});





