let num = Number(prompt("Enter your number"));

// Method 1:-
// let arr = [];

// for (let i=1; i<=num; i++){
//     arr.push(i);
// }

// const reduce = (a, b)=>{
//     return a*b
// }
// console.log(arr.reduce(reduce))




// Method 2:-
// function factorial(number){
//     let arr = Array.from(Array(number+1).keys())
//     let c = arr.slice(1,).reduce((a, b)=> a*b)
//     return c
// }
// console.log(factorial(num))




// Method 3:-
function facFor(number){
    let fac = 1
    for (let index = 1; index <= number; index++) {
        fac = fac * index
    }
    return fac
}

console.log(facFor(num))