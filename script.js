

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

let brushSize = document.getElementById("brushSize");
let Brush =Number(brushSize.value);

brushSize.addEventListener("input", ()=>{
    Brush = Number(brushSize.value);
});

canvas.addEventListener("pointermove",(e)=>{
    if(isPrinting==false) {return}
    else{
    ctx.fillRect(e.offsetX,e.offsetY,Brush,Brush);
    }
});

const rst = document.getElementById("rstbtn");
rst.addEventListener("click",()=>{
    ctx.clearRect(0,0,canvas.width,canvas.height)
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
// --- Firebase Setup ---
const firebaseConfig = {
  apiKey: "AIzaSyCO4uZ1o-18xljZGv7RTp14kFcKS6yYNdM",
  authDomain: "simple-canvas-nu.firebaseapp.com",
  projectId: "simple-canvas-nu",
  storageBucket: "simple-canvas-nu.firebasestorage.app",
  messagingSenderId: "277317337877",
  appId: "1:277317337877:web:5371fd69a56cd815489f1c",
  measurementId: "G-ZPXD8KQ2NM"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

document.getElementById('saveGalleryBtn').addEventListener('click', async () => {
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = canvas.width;
  tempCanvas.height = canvas.height;
  const tempCtx = tempCanvas.getContext('2d');
  tempCtx.fillStyle = '#ffffff';
  tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
  tempCtx.drawImage(canvas, 0, 0);

  const imageData = tempCanvas.toDataURL('image/jpeg', 0.8);

  try {
    await db.collection("drawings").add({
      image: imageData,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    alert('Saved to online gallery!');
  } catch (error) {
    console.error(error);
    alert('Error saving: ' + error.message);
  }
});