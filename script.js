let clickButton = document.getElementById("btn-test");
let clickButtonTwo = document.getElementById("btn-test2");
let divbox = document.getElementById("child");
let sidetext = document.getElementById("text");
let sidetextTwo = document.getElementById("text-two");


clickButton.addEventListener("click",function(){
    sidetextTwo.classList.remove("textdisplayed");
    setTimeout(function()
        {divbox.classList.add("hovered");},0)
    setTimeout(function()
        {sidetext.classList.toggle("textdisplayed");},)
    clickButton.classList.toggle("inlinedisplay");
    clickButtonTwo.classList.remove("inlinedisplay");
});

clickButtonTwo.addEventListener("click",function(){
    sidetext.classList.remove("textdisplayed");
    divbox.classList.remove("hovered");
    sidetextTwo.classList.toggle("textdisplayed");
    clickButtonTwo.classList.toggle("inlinedisplay");
    clickButton.classList.remove("inlinedisplay");
});