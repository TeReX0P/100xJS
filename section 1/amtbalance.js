let balance=
{
    [{user:"A",amount:100},
    [{user:"B",amount:200},
    [{user:"C",amount:50}]
}
function balanceOf(user){
  let sum = 0;
    for(let i=0;i<balance.length;)
    {
        if(balance[i].user==user){
          sum+=balance[i].amount;
        }
      }
  return sum;
    }
console.log(balanceOf("A"));
console.log(balanceOf("B"));
console.log("A:"+balanceOf("A")+" B:"+balanceOf("B"))