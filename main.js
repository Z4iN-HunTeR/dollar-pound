// let dollar = document.getElementById('dollar');
// let pound = document.getElementById('pound');

// dollar.onkeyup = function(){
//         pound.value = dollar.value * 48.54;
// }

// dollar.onkeyup = function(){
//         dollar.value = pound.value / 48.54;
// }



let dollar = document.getElementById('dollar');
let pound  = document.getElementById('pound');

dollar.onkeyup = function() {
    pound.value = dollar.value * 47.85;
}

pound.onkeyup = function() {
    dollar.value = pound.value / 47.85;
}
