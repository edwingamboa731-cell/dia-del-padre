AOS.init({
duration:1200
});

const year = new Date().getFullYear();
const total = year - 1979;

let count = 0;

const interval = setInterval(() => {

count++;

document.getElementById("counter").innerText = count;

if(count >= total){
clearInterval(interval);
}

},50);

tsParticles.load("particles-js",{

particles:{
number:{
value:80
},
color:{
value:"#FFD700"
},
move:{
enable:true,
speed:1
},
size:{
value:3
},
opacity:{
value:0.5
},
links:{
enable:true,
color:"#FFD700",
opacity:0.2
}
},

background:{
color:"#0b1120"
}

});