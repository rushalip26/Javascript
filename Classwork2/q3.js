function payment(status){
    return new Promise((resolve,reject)=>{
        if (status) {
            resolve("Payment Successful")
        } else {
            reject("Error in Payment")
        }
    })
}
payment(true).then((r)=>{
    console.log(r);
})
.catch((err)=>{
    console.log(err);
})