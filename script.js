// Script licensed under MIT license, check repository(https://github.com/geaxaefell/Documentable/) to see details in LICENSE file
let vertices = +(new URLSearchParams(window.location.search).get("v") ?? Math.floor(Math.random() * 7)+1);
const canvas = document.querySelector("canvas");
const buffer = document.createElement("canvas");
canvas.width = buffer.width = window.innerWidth;
canvas.height = buffer.height = window.innerHeight;
buffer.width = canvas.width;
buffer.height = canvas.height;
const bctx = buffer.getContext("2d");
const ctx = canvas.getContext("2d");
bctx.strokeStyle = ["crimson", "red", "orange", "yellow", "green", "blue", "purple", "brown"][Math.floor(Math.random() * 8)];
bctx.translate(canvas.width / 2, canvas.height / 2);
const angles = [];
bctx.lineWidth = 360/vertices;
for(let i = 0; i < vertices; i++){
    angles.push(((360/vertices)*i)* Math.PI / 180)
}
angles.forEach(element => {
    console.log(element, Math.cos(element)*100, Math.sin(element)*-100)
    bctx.beginPath();
    bctx.moveTo(0,0);
    bctx.lineTo(Math.cos(element)*100, Math.sin(element)*-100);
    bctx.stroke();
});
ctx.drawImage(buffer, 0, 0);
