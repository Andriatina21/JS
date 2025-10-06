var indice=0;
superpositions();
superposition(indice);

function button(n){
 superposition(indice+=n);
}
function superposition(n){
	var i;
	var worktab= document.getElementsByClassName("img");
   console.log(worktab);
   if (n>worktab.length) {
   	indice=0;
   }
   if (n<0) {
   	indice=worktab.length;
   }
   for(i=0;i<worktab.length;i++){
    worktab[i].style="z-index:0;visibility:hidden;";
    worktab[indice-1].style="z-index:2;visibility:visible;";
 }
}
function superpositions() {
      var i;
      var worktab= document.getElementsByClassName("img");
    
    for (i = 0; i < worktab.length; i++) {
    worktab[i].style="z-index:0;visibility:hidden";  }
    indice++;
    if (indice > worktab.length) {indice = 1} 
    worktab[indice-1].style="z-index:2;visibility:visible;";  
    setTimeout("superpositions()",1000);

}
