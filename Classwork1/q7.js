const employee=[
    {name:"Tom",salary:12900},
    {name:"Harry",salary:12400},
    {name:"Jerry",salary:25000},
    {name:"John",salary:40000}
];
const filtersalary= employee.filter((employee)=>{
    return employee.salary>12900
})
console.log(filtersalary);
