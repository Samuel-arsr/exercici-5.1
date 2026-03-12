function funcionPrincipal(){
    let x = parseFloat(document.getElementById("n1").value);
    let y = parseFloat(document.getElementById("n2").value);
    let result = Mitjana(x,y)
    document.getElementById("output").innerHTML = result;
}

function Mitjana(x,y){
    return(x+y)/2
}