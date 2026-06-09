let balance = [
    {user:"A",amount:100},
    {user:"B",amount:200},
    {user:"A",amount:50}
]
function balanceOf(user) {
    let sum = 0;
    for (let i = 0; i < balance.length; i++) {
        if (balance[i].user === user) {
            sum += balance[i].amount;
        }
    }
    return sum
}
let a=balanceOf("A")
let b=balanceOf("B")
console.log("A:"+a,"B:"+b)