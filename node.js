const radius = document.getElementById("radius");
const radbtn = document.getElementById("subbtn");
const result = document.getElementById("result");
let rresult;
const PI = 3.14;

radbtn.onclick = function(){
    rresult = radius.value;
    rresult = Number(rresult);
    if (rresult > 0){
        result.textContent = `The result is : ${Math.round((rresult * PI * 2) * 100) / 100} cm`
    }
    else if(rresult <= 0){
        window.alert('enter a number above 0');
    }
    else{
        window.alert('you must enter a number')
    }
}