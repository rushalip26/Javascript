const order=[
    {pname:"ABC",price:300},
    {pname:"PQR",price:10000},
    {pname:"IJK",price:400},
    {pname:"MNO",price:800}
];
const totalSales=order.reduce((total,order)=>
    total=total+order.price,0
);
console.log(totalSales);
