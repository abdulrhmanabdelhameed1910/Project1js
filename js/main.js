
/* Show Date , Time*/
document.getElementById('click').onclick= function(){

    document.getElementById('result').innerHTML=Date();
}  

/* Turn on , Turn Off the Lump */
document.getElementById('turn on').onclick= function(){

    document.getElementById('myimage').src ='img/turn On Lump.gif';
}
document.getElementById('turn off').onclick= function(){

    document.getElementById('myimage').src='img/Turn Off Lump.gif'
}
    