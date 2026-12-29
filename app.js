let copy1 = document.getElementById("copy1");
let code1 = document.getElementById("code1");
code1.value = `git clone: git clone https://github.com/cosmooowanttobeadev/JS-calculator.git`;

copy1.onclick = function() {
    code1.select();
    code1.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(code1.value);
    alert("Copied the text: " + code1.value);
}

console.log("hello");
