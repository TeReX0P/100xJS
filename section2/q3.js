let user=[

    {id:1,name:"alice"},
    {id:2,name:"bob"}
    ]
let obj={}
for (i=0; i<user.length; i++){
    obj[user[i].id]=user[i].name
}
console.log(obj)