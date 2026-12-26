
const canvas = document.getElementById("canv");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");


let isPrinting = false;

colorPicker.addEventListener("input",() => {
    ctx.fillStyle = colorPicker.value;
});

canvas.addEventListener("pointerdown",() => {
    isPrinting = true;
});

canvas.addEventListener("pointerup",() => {
    isPrinting = false;
});

canvas.addEventListener("pointerleave", () => {
    isPrinting = false;
});

canvas.addEventListener("pointermove",(e)=>{
    if(isPrinting==false) {return}
    else{
    ctx.fillRect(e.offsetX,e.offsetY,6,6);
    }
});

const rst = document.getElementById("rstbtn");
rst.addEventListener("click",()=>{
    ctx.clearRect(0,0,canvas.height,canvas.width)
});

const b=document.getElementById("btnJpeg");
b.addEventListener("click",()=>{
    const link = document.createElement("a");
    link.download = "my-art.jpg";
    link.href = canvas.toDataURL('image/jpeg', 0.9);
    link.click();
});
const bt=document.getElementById("btnPng");
bt.addEventListener("click",()=>{
    const link = document.createElement("a");
    link.download = "my-art.png";
    link.href = canvas.toDataURL();
    link.click();
});

