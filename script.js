let number = 50;

if (number > 0) {
    console.log(true)
} else if (number < 0) {
    console.log(false)
} else {
    console.log("zero")
}

let day = 7;

switch (day) {
    case 1:
        console.log("Monday")
        break;
    case 2:
        console.log("Tuesday")
        break;
    case 3:
        console.log("Wednesday")
        break;
    case 4:
        console.log("Thursday")
        break;
    case 5:
        console.log("Friday")
        break;
    case 6:
        console.log("Saturday")
        break;
    case 7:
        console.log("Sunday")
        break;
}

//Loops

//For Loop

let i = 1;

{
    for (let i = 1; i <= 5; i++) {
        console.log(i)
    }
}

// While Loop

let x = 1

while (x <= 5) {
    console.log(x);
    x++
}

// Do-While Loop
let y = 1

do {
    console.log(y);
    y++;
} while (y <= 5);

// Control Flow with Break
{
    for (let z = 1; 1 < 5; z++) {
        if (z === 3) {
            break;
        }
        console.log(z)
    }
}

//Control Flow with Continue
{
    for (let b = 1; b <= 5; b++) {
        if (b === 3) {
            continue;
        }
        console.log(b)
    }
}

//Scope and Context
let globalVar = "Sunlight";

function Outdoors() {
    let localVar = "Grass";

    console.log(globalVar); //accessible
    console.log(localVar); //accessible
}

Outdoors();

console.log(globalVar); //accessible
console.log(localVar); //inaccessible