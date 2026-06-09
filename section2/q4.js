let b=[
    { a: 0, b: null, c: "hello", d: undefined, e: 5 }
]
function clean(arr) {
    let obj = {};
    for (let i = 0; i < arr.length; i++) {
        for (let key in arr[i]) {
            if (arr[i][key]) {
                obj[key] = arr[i][key];
            }
        }
    }   
    return obj;
}
console.log(clean(b))