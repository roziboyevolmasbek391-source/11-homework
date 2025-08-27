function countAll(text) {
    let harflar = 0;
    let raqamlar = 0;

    for (let char of text ){
        if (/[a-zA-Z]/.test(char)) {
            harflar++;
        }else if (/[0-9]/.test(char)){
            raqamlar++;
        }
    }

    return {"Harflar": harflar, "Raqamlar": raqamlar };
}

console.log(countAll("Hello world"));
console.log(countAll("H3ll0 Wor1d"));   
console.log(countAll("149990"));