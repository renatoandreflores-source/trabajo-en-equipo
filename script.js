let stock=40;
function comprar() {
    let asiento=document.getElementById("asiento").value;
    let cantidad=document.getElementById("cantidad").value;
    
    if(asiento==1) {
        precio=50
    }
    else if(asiento==2){
        precio=70
    }
    else if(asiento==3){
        precio=90
    }
    else if(asiento==4){
        precio=120
    }
    else{
        precio="ERROR"
    }
    if(cantidad > stock) {
        document.getElementById("respuesta").innerHTML="no hay stock";}
    
    else {
        let total= precio * cantidad;
        if(cantidad>5){
            total=total-(total*15/100);
        }
            stock=stock-cantidad;
            document.getElementById("respuesta").innerHTML=
            "Total: S/. " + total + "<br>Stock restante:" + stock;
}
}