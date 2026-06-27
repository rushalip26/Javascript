class Emp {
    name="Harry"
    id=1
    salary=12900
    displayInfo(){
        console.log(this.name);
        console.log(this.id);
        console.log(this.salary);
    }
}
const  a = new Emp()
a.displayInfo()