const generate =document.getElementById("generate")
generate.addEventListener("click",function(e){
    e.preventDefault();
    const color1 = document.getElementById("color1").value;
    const color2 = document.getElementById("color2").value;
    const outerBg = document.getElementById("outerBg");
    const innerBg = document.getElementById("innerBg");
    const generate = document.getElementById("generate");
    const options = document.querySelectorAll(".options");

    innerBg.style.backgroundColor = "#928f8f0a";
    outerBg.style.background=`linear-gradient(${color1},${color2})`;

    if(color1==="--Select--" || color2==="--Select--"){
        alert("Both fields are required!")
        return;
        
    }
    if(color1 == "Black" && color2 == "Black"){
        options.forEach((e) => {
            e.style.background = "black";
            e.style.color = "white";
            e.style.border = "1px solid white";
        })
        innerBg.style.color = "white";
        innerBg.style.border = "1px solid white";
        generate.style.color = "white";
        generate.style.border = "1px solid white";
        
    }
    else{
        options.forEach((e) => {
            e.style.background = "#928f8f0a";
            e.style.color = "black";
            e.style.border = "1px solid black";
        })
        innerBg.style.color = "black";
        innerBg.style.border = "1px solid black";
        generate.style.color = "black";
        generate.style.border = "1px solid black";
    }

});