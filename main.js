canvas = document.getElementById("game");
ctx = canvas.getContext("2d");

const playerImage = new Image();
playerImage.src = "smile.jpg";

ctx.fillStyle = "black";
ctx.fillRect(0, 0, 400, 400);

let player = {
    x: 180,
    y: 180,
    size: 80, 
    speed: 2
};

let keys = {};

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

function loop () {
    // clear screen
    ctx.clearRect(0, 0, 400, 400);

    if (keys["ArrowRight"]) player.x += player.speed;
    if (keys["ArrowLeft"])  player.x -= player.speed;
    if (keys["ArrowDown"])  player.y += player.speed;
    if (keys["ArrowUp"])    player.y -= player.speed;

    if (player.x < 0) player.x = 0;
    if (player.y < 0) player.y = 0;
    if (player.x + player.size > 400) player.x = 400 - player.size;
    if (player.y + player.size > 400) player.y = 400 - player.size;



    // draw container
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, 400, 400);

    //draw player
    ctx.drawImage(
    playerImage,
    player.x,
    player.y,
    player.size,
    player.size
);


    requestAnimationFrame(loop);
}

loop();
