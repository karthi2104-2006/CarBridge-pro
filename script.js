// ==========================================
// CarBridge Pro v2.0
// Part 1 - Foundation
// ==========================================

// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getDatabase,
    ref,
    set,
    onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// ==========================================
// Firebase Config
// ==========================================

const firebaseConfig = {

    apiKey: "AIzaSyAMiKiMnXYrgH_TLijNewZfrcw-6vcn4ys",

    authDomain: "rc-car-internet.firebaseapp.com",

    databaseURL:
    "https://rc-car-internet-default-rtdb.asia-southeast1.firebasedatabase.app",

    projectId: "rc-car-internet",

    storageBucket:
    "rc-car-internet.firebasestorage.app",

    messagingSenderId:
    "48493347707",

    appId:
    "1:48493347707:web:fd1c1a841c9ec930f033de"

};

// ==========================================

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

// Firebase References

const cmdRef =
ref(db,"car1/cmd");

const batteryRef =
ref(db,"car1/battery");

// ==========================================
// HTML Objects
// ==========================================

const connection =
document.getElementById("connection");

const batteryFill =
document.getElementById("batteryFill");

const batteryText =
document.getElementById("batteryText");

const command =
document.getElementById("command");

const lastUpdate =
document.getElementById("lastUpdate");

const horn =
document.getElementById("horn");

const light =
document.getElementById("light");

const photo =
document.getElementById("photo");

const record =
document.getElementById("record");

const speed =
document.getElementById("speed");

const speedValue =
document.getElementById("speedValue");

const joystickZone =
document.getElementById("joystickZone");

// ==========================================
// Variables
// ==========================================

let currentCommand="S";

let lights=false;

// ==========================================
// Startup
// ==========================================

import { onDisconnect } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

window.addEventListener("online", () => {
    connection.innerHTML = "🟢 Online";
});

window.addEventListener("offline", () => {
    connection.innerHTML = "🔴 Offline";
});



command.innerHTML="STOP";

speedValue.innerHTML="Level 4";

// ==========================================
// Send Command
// ==========================================

function sendCommand(cmd){

    if(currentCommand===cmd)
        return;

    currentCommand=cmd;

    command.innerHTML=cmd;

    lastUpdate.innerHTML=
    new Date().toLocaleTimeString();

    set(cmdRef,cmd);

}

// ==========================================
// Battery
// ==========================================


onValue(batteryRef,(snapshot)=>{

    if(snapshot.exists()){

        let value=snapshot.val();

        batteryFill.style.width=value + "%";

        batteryText.innerHTML=value + "%";

        if(value>60){

            batteryFill.style.background="limegreen";

        }

        else if(value>30){

            batteryFill.style.background="orange";

        }

        else{

            batteryFill.style.background="red";

        }

    }

});
// ==========================================
// Speed
// ==========================================

speed.addEventListener("input",()=>{

    speedValue.innerHTML=
    "Level "+speed.value;

});

// ==========================================
// Horn
// ==========================================

horn.onclick=()=>{

    sendCommand("Y");

    setTimeout(()=>{

        sendCommand("S");

    },200);

};

// ==========================================
// Light
// ==========================================

light.onclick=()=>{

    lights=!lights;

    if(lights){

        light.innerHTML="💡 Lights ON";

    }else{

        light.innerHTML="💡 Lights OFF";

    }

};

// ==========================================
// Photo
// ==========================================

photo.onclick=()=>{

    alert("Photo Feature Coming Soon");

};

// ==========================================
// Record
// ==========================================

record.onclick=()=>{

    alert("Video Recording Coming Soon");

};
// ==========================================
// JOYSTICK (NippleJS)
// ==========================================

const joystick = nipplejs.create({
    zone: joystickZone,
    mode: "static",
    position: { left: "50%", top: "50%" },
    color: "blue",
    size: 180
});

joystick.on("move", function (evt, data) {

    if (!data.angle) return;

    let angle = data.angle.degree;
    let cmd = "S";

    if (angle >= 337.5 || angle < 22.5) {
        cmd = "R";
    }
    else if (angle >= 22.5 && angle < 67.5) {
        cmd = "H";      // Forward Right
    }
    else if (angle >= 67.5 && angle < 112.5) {
        cmd = "F";
    }
    else if (angle >= 112.5 && angle < 157.5) {
        cmd = "G";      // Forward Left
    }
    else if (angle >= 157.5 && angle < 202.5) {
        cmd = "L";
    }
    else if (angle >= 202.5 && angle < 247.5) {
        cmd = "I";      // Backward Left
    }
    else if (angle >= 247.5 && angle < 292.5) {
        cmd = "B";
    }
    else if (angle >= 292.5 && angle < 337.5) {
        cmd = "J";      // Backward Right
    }

    sendCommand(cmd);

});

joystick.on("end", function () {
    sendCommand("S");
});
const stop = document.getElementById("stop");

stop.onclick = () => {

    sendCommand("S");

};