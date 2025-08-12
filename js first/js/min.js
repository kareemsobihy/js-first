document.querySelector("#form-vaildd").addEventListener("submit",function(event){
var works= document.querySelector("#works").value;
var results = document.querySelector("#result");

var myli = document.createElement('li');
myli.innerHTML = works;

results.append(myli);
event.preventDefault();

    })
    var x = document.querySelector("#form-vaildd :nth-of-type(2)");
    X.style.color = "red";