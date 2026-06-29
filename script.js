const input = document.getElementById('inputBox');
const buttons = document.querySelectorAll('button');

let string = "";

Array.from(buttons).forEach((button) => {
    button.addEventListener('click', () => {
        const value = button.innerHTML;

        if (value === '=') {
            try {
                string = String(eval(string));
            } catch (error) {
                string = "";
            }
        } 
        else if (value === 'AC') {
            string = "";
        } 
        else if (value === 'DEL') {
            string = string.slice(0, -1);
        } 
        else {
            string += value;
        }

        input.value = string;
    });
});