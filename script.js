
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

//AI

// In script.js
document.getElementById('saveGalleryBtn').addEventListener('click', () => {
  // Use a temp canvas so transparent areas turn white instead of black
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = canvas.width;
  tempCanvas.height = canvas.height;
  const tempCtx = tempCanvas.getContext('2d');
  tempCtx.fillStyle = '#ffffff';
  tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
  tempCtx.drawImage(canvas, 0, 0);

  // Compress slightly (0.8 quality) to stay well within localStorage's ~5MB limit
  const imageData = tempCanvas.toDataURL('image/jpeg', 0.8);

  // Get existing drawings array or start a new one
  const gallery = JSON.parse(localStorage.getItem('myDrawings')) || [];
  gallery.push({
    id: Date.now(),
    image: imageData,
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem('myDrawings', JSON.stringify(gallery));
  alert('Saved to gallery!');
});
