function calculateArea(length,width){
    return length*width
}
console.log("Area: " + calculateArea(5,5) )
console.log("Area: " + calculateArea(5,10) )
console.log("Area: " + calculateArea(10,10) )

function checkTemperature(n){
    if(n>30){
        return"Hot"
    }else if(n<30){
        return"Cold"
    }
}
  console.log(checkTemperature(35)) 
  console.log(checkTemperature(25)) 