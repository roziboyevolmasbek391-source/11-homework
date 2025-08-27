let Expenses = {
    water: 0,
    gas: 0,
    electricity: 0,
   
    addExpense: function(type, amount) {
        if (type === "water") this.water += amount
        else if (type === "gas") this.gas += amount
        if (type === "electricity") this.electricity += amount
        else console.log("Noto'g'ri tur kiritildi");
    },
    
    removeExpense: function(type, amount) {
        if (type === "water") this.water -= amount
        else if (type === "gas") this.gas -= amount
        if (type === "electricity") this.electricity -= amount
        else console.log("Noto'g'ri tur kiritildi");
        
    },
    printMonthlyReport: function() {
        if (this.water === 0 &&this.gas === 0 &&this.electricity === 0){
            console.log("Hali oylik hisobotlar yo'q")
        } else {
            console.log(`Suv ucun oylik xarajat: $${this.water}`);
            console.log(`Gas ucun oylik xarajat: $${this.gas}`);
            console.log(`Elektr ucun oylik xarajat: $${this.electricity}`);
        
        }

	}
};


Expenses.addExpense("water",200)
Expenses.addExpense("gas",300)
Expenses.printMonthlyReport("")

Expenses.removeExpense("gas", 100)
Expenses.printMonthlyReport