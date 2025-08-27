const todoList ={
    tasks: [],

    addTask: function(task){
        this.tasks.push(task);
        console.log(`Lesson qowildi: ${task}`);
    },

    removeTask: function(id) {
        if ((id) >= 0 && id < this.tasks.length) {
            let deleted = this.tasks.splice(id, 1);
            console.log(`Lesson ocirildi: ${deleted}`);
        } else{
            console.log("Noto'g'ri Id kiritildi");
        }
    },

    printTasks: function() {
        console.log("Vazifalar ro'yxati");
        if (this.tasks.length === 0) {
            console.log(" Hali vazifalar yo'q");
        } else {
            this.tasks.forEach((task,index) =>{
                console.log(`${index} -> ${task}`);
            });
        }
    }

};



todoList.addTask("JavaScript o'rganish");
todoList.addTask("Kitob o'qish");
todoList.printTasks();

todoList.removeTask(0);
todoList.printTasks();
