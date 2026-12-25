
const canvas = document.getElementById("canv");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");


let isPrinting = false;

colorPicker.addEventListener("input",() => {
    ctx.fillStyle = colorPicker.value;
});

canvas.addEventListener("mousedown",() => {
    isPrinting = true;
});
canvas.addEventListener("mouseup",() => {
    isPrinting = false;
});

canvas.addEventListener("mousemove",(e)=>{
    if(isPrinting==false) {return}
    else{
    ctx.fillRect(e.offsetX,e.offsetY,6,6);
    }
});

const b=document.getElementById("btn");
b.addEventListener("click",()=>{
    const link = document.createElement("a");
    link.download = "my-art.png";
    link.href = canvas.toDataURL();
    link.click();
});

