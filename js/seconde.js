
function myFunction(){
    var a= Number(document.querySelector("#valeurA").value);
    var b= Number(document.querySelectorAll("input")[1].value);
    var c= Number(document.querySelector("#valeurC").value);
    var delta= (b*b)-(4*a*c);
    var d = Math.sqrt(delta);
    var x1; 
    var x2;
    if (a==0) {
        x1=-c/b;
    document.getElementById("valeurD").value=x1;
    }
    /*delta négative n ' a pas de solution*/
    else if (delta<0) {
        x1="Pas de solution";
        x2="Pas de solution";
    document.getElementById("valeurD").value=x1;
    document.getElementById("valeurE").value=x2;
    }
    /*delta égale à 0 a une solution unique*/
    else if (delta==0) {
        x1=-b/(2*a);
        x2=-b/(2*a);
    document.getElementById("valeurD").value=x1;
    document.getElementById("valeurE").value=x2;
    }
    /*delta positive a deux solutions distinctes*/
    else if (delta>0) {
        x1=(-b-d)/(2*a);
        x2=(-b+d)/(2*a);
    document.getElementById("valeurD").value=x1;
    document.getElementById("valeurE").value=x2;
    }

   }   
