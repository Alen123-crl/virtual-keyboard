let caps = true; // start with caps ON

function displaynumber(num){
    console.log(num);
    document.getElementById('data').value+=num
    
}
function addChar(char) {
    
    if (char.toLowerCase() !== char.toUpperCase()) {
        if (caps) {
            char = char.toUpperCase();
        } else {
            char = char.toLowerCase();
        }
    }

    document.getElementById('data').value += char;
}
function removeitem(){
    document.getElementById('data').value=(document.getElementById('data').value).slice(0,-1)
}


function CapsLock() {
    caps = !caps;  // just toggle true/false

}

function enter(char) {
    if (char === "Enter") {
        document.getElementById('data').value += "\n"; // adds a new line
    } else {
        document.getElementById('data').value += char;
    }
}
function cleardata(){
document.getElementById('data').value=""
}