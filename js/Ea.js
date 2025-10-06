function myfunction(){
    var r1,r2,r3,u1,u2,u3,E,r23,I1,I2,I3;
    var r1=Number(document.getElementById('r1').value);
    var r2=Number(document.getElementById('r2').value);
    var r3=Number(document.getElementById('r3').value);
    var r4=Number(document.getElementById('r4').value);
    var E=Number(document.getElementById('E').value);
    if (r1 < 0 || r2 < 0 || r3 <0 || r4 <0 || E < 0 ){
        alert("Valeur_negatif_inexiste_pas")
        return
    } 

    
    delta=(r2*r3)+(r1+r4)*(r2+r3);
    /* R2 et R3 sont en parallèle , on calcule r23 qui est le résistanxe équivalence de R2 et R3 */
    r23=(r2*r3)/(r2+r3);

    I1=I4=E/(r1+r23+r4);
    I2=(E * r3) / delta;
    I3=(E * r2) / delta;

    u1=r1 * I1;
    u2=r2 * I2;
    u3=r3 * I3;
    u4=r4 * I4;
    /* Maintenant R1 , R23 et R4 sont en série , on applique le diviseur de tension pour calculer u1 de R1 */
    /*u1=(r1/(r1+r23+r4))*u;
    u2=u;

    I1=(u/(r1+r23+r2));
    I2=(u2/r2);
    I3=(u2/r3);*/
    document.getElementById('u1').value=u1.toFixed(3);
    document.getElementById('u2').value=u2.toFixed(3);
    document.getElementById('I1').value=I1.toFixed(3);
    document.getElementById('I2').value=I2.toFixed(3);
    document.getElementById('I3').value=I3.toFixed(3);
    document.getElementById('I4').value=I4.toFixed(3);
}
