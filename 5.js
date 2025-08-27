function numAll(arr) {
    let raqamlimatn = []

    for (let str of arr) {
        if (/[0-9]/.test(str)) { 
            raqamlimatn.push(str);
        }
    }

    return raqamlimatn;
}



console.log(numAll(["1a","a","2b","b"]));
console.log(numAll(["abc","abc10"]));
console.log(numAll(["abc","abc10","a10bc","bcd"]));
console.log(numAll(["this is a test", "test1"]));