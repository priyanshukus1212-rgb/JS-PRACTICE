let a = Math.random()
let b = Math.random()
let c = Math.random()

let adj = {
    first: "Crazy",
    second: "Amazing",
    third: "Fire"
}
let shop_name = {
    first: "Engine",
    second: "Foods",
    third: "Garments"
}
let another = {
    first: "Bros",
    second: "Limited",
    third: "Hub"
}

let word1;
let word2;
let word3;

if(a<0.33){
    word1 = adj.first
}
else if(a >= 0.33 && a <0.66){
    word1 = adj.second
}
else{
    word1 = adj.third
}


if(b<0.33){
    word2 = shop_name.first
}
else if(b >= 0.33 && b <0.66){
    word2 = shop_name.second
}
else{
    word2 = shop_name.third
}


if(c<0.33){
    word3 = another.first
}
else if(c >= 0.33 && c <0.66){
    word3 = another.second
}
else{
    word3 = another.third
}

console.log(`${word1} ${word2} ${word3}`)