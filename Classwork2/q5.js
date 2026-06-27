//Default Parameter
function add(a,b=10){
    console.log(a+b);
}
add(10)
//add(10,20)

//Rest Parameter
const c =[10,5,40,6,9]
function findMax(){
    return Math.max(...c)
}
console.log(findMax());
