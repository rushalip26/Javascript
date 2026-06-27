const arr =[10,3,5,4,7,90]
const a = arr.map((arr)=>{
    return arr*arr    
})
console.log(a);
const b = arr.filter((arr)=>{
    return arr%2==1
})
console.log(b);
const c =arr.reduce((tot,arr)=>{
    return tot=tot+arr
})
console.log(c);

