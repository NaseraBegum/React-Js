function genTicket(n){
     let arr = new Array(n)
    for (let i=0; i<n; i++){
        arr[i] = Math.floor(Math.random() *10)
    }
     return arr
}



function sum(arr) {
    return arr.reduce ((sum,curr) => sum + curr, 0)
    // sum = accumulator, jo previous result store karta hai.
    // curr = current element, jis par abhi operation ho raha hai.
    // 0 = initial value of accumulator.
}

export {genTicket,sum}