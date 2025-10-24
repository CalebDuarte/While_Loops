// write a js program using while loop to calculate the sum of even numbers

let sum = 0;
let even = 0;
let i = 0;
while(i < 15){
    even += 2;
    sum += even
    i++
    if( sum === 240)
        console.log(sum)
}
