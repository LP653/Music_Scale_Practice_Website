let j = null;
let numKeys = 2;
const choices = document.querySelectorAll('.choice');
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let n = numKeys;
        numKeys = Number(choice.getAttribute('class').replace('choice ', ''));
        if (j !== null) {
            makeShapes();
            holdEffect(j, n);
        }
    });
});

let radius = 250;

const dial = document.querySelector("#dial");
let borderSize = Math.ceil(window.getComputedStyle(dial).getPropertyValue('--border-size').replace("px", ""));
let fullRadius = radius + borderSize;
dial.style.width = (2*radius) + "px";
dial.style.height = (2*radius) + "px";
dial.style.borderRadius = "50%";

const keys = document.querySelectorAll(".key");

const holdEffect = (i, n) => {
    for (let k = 0; k < n; k++) {
        if (j !== null) {
            keys.item(j-1).style.border = '1px solid white';
            j -= 12/n;
            if (j < 1) j = 12 + j;
        }
    }
    for (let k = 0; k < numKeys; k++) {
        keys.item(i-1).style.border = '5px solid white';
        i -= 12/numKeys;
        if (i < 1) i = 12 + i;
    }
};

keys.forEach((key) => {
    let i = window.getComputedStyle(key).getPropertyValue('--i');
    
    key.style.zIndex = '2';
    key.style.position = "absolute";
    let x_pos = (borderSize/2 + radius) * (1 + Math.cos(Math.PI*(i-3)/6)) + borderSize*0.1;
    let y_pos = (borderSize/2 + radius) * (1 + Math.sin(Math.PI*(i-3)/6)) + borderSize*0.1;
    key.style.left = `${x_pos}px`;
    key.style.top = `${y_pos}px`;
    
    key.addEventListener("mouseover", () => {
        key.style.color = "black";
        key.style.backgroundColor = "#ddd";
    });
    key.addEventListener("mouseout", () => {
        key.style.color = 'white';
        key.style.backgroundColor = 'black';
    });
    key.addEventListener("click", () => {
        holdEffect(i, numKeys);
        j = i;
        makeShapes();
    });
});

const canvas = document.querySelector('#dialCanvas');

const makeShapes = () => {
    const shape = canvas.getContext("2d");
    shape.clearRect(0,0,canvas.width,canvas.height); 
    shape.beginPath();
    const gradient = shape.createRadialGradient(
        500, 500, 350,
        500, 500, 500
    );
    gradient.addColorStop(0, 'rgba(85, 170, 145, 0.8)');
    gradient.addColorStop(1, 'rgba(187, 79, 245, 0.5)');
    shape.strokeStyle = gradient;
    shape.lineWidth = 15;
    switch (numKeys) {
        case 2:
            shape.moveTo(
                500*(1-1.1*Math.cos(Math.PI*(j-3)/6)),
                500*(1-1.1*Math.sin(Math.PI*(j-3)/6))
            );
            shape.lineTo(
                500*(1+1.1*Math.cos(Math.PI*(j-3)/6)),
                500*(1+1.1*Math.sin(Math.PI*(j-3)/6))
            );
            break;
        case 3:
            shape.moveTo(
                500*(1+Math.cos(Math.PI*(j-3)/6)),
                500*(1+Math.sin(Math.PI*(j-3)/6))
            );
            shape.lineTo(
                500*(1+Math.cos(Math.PI*(j-7)/6)),
                500*(1+Math.sin(Math.PI*(j-7)/6))
            );
            shape.lineTo(
                500*(1+Math.cos(Math.PI*(j-11)/6)),
                500*(1+Math.sin(Math.PI*(j-11)/6))
            );
            shape.lineTo(
                500*(1+Math.cos(Math.PI*(j-3)/6)),
                500*(1+Math.sin(Math.PI*(j-3)/6))
            );
            break;
        case 4:
             shape.moveTo(
                500*(1+Math.cos(Math.PI*(j-3)/6)),
                500*(1+Math.sin(Math.PI*(j-3)/6))
            );
            shape.lineTo(
                500*(1+Math.cos(Math.PI*(j-6)/6)),
                500*(1+Math.sin(Math.PI*(j-6)/6))
            );
            shape.lineTo(
                500*(1+Math.cos(Math.PI*(j-9)/6)),
                500*(1+Math.sin(Math.PI*(j-9)/6))
            );
            shape.lineTo(
                500*(1+Math.cos(Math.PI*j/6)),
                500*(1+Math.sin(Math.PI*j/6))
            );
            shape.lineTo(
                500*(1+Math.cos(Math.PI*(j-3)/6)),
                500*(1+Math.sin(Math.PI*(j-3)/6))
            );
            break;
        default:
            return;
    }
    shape.stroke();
};