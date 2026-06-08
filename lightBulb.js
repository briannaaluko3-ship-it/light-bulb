function toggleLight (){

    let image = document.getElementById("lightBulb")

    if(image.src.includes("pic_bulboff.gif")){
        image.src = "assets/pic_bulbon.gif";
    } else {
        image.src = "assets/pic_bulboff.gif";
    }
}