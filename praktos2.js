let expenseTracker = {
    expenses: [],
    addExpense(name, sum, category) {
        if(sum>0){
            this.expenses.push({
                id: this.expenses.length,
                title: name,
                amount: sum,
                category: category
            });
        return "Операция выполнена успешна!"
        }
        else{
            return "Ошибка!Сумма не может быть меньше или равна нулю"
        }    
    },
    printAllExpenses(){
        if (this.expenses.length === 0){
            console.log("Ошибка!Массив пустой")
        }
        else{
            for(let i = 0;i < this.expenses.length;i++){
            console.log(this.expenses[i])
            }
        }
    },
    getTotalAmount(){
        if(this.expenses.length === 0){
            return "Ошибка!Массив пустой"
        }
        else{
            let total = this.expenses.reduce((sum, expense)=> sum + expense.amount,0)
            console.log("============Чек===========")
            console.log("Количество расходов: " + this.expenses.length)
            console.log("Сумма расходов: "+ total)

            return total
        }
    },
    getExpensesByCategory(categoryName){
        let result = this.expenses.filter(expense=> expense.category === categoryName )
        let total = result.reduce((sum,expense)=> sum+expense.amount,0)
        if (total === 0){
            return "По данной категории нету расходов"
        }
        else{
            console.log("Вы потратили на данную категорию " + total)
            return result
        }
        
    },
    findExpenseByTitle(titleName){
        let result = this.expenses.find(expense=> expense.title === titleName)
        console.log("Вот самый первый расход с таким названиме: " , result)
        if (!result){
            let choose = null
            do{
                console.log("Расход не найден. Можно добавить новый.")
                choose = prompt("Хотите добавить расход? 1.Да/2. Нет")
            }while(choose !== "1" && choose !== "2")
            if (choose === "2"){
                return null
            }
            else if(choose === "1"){
                let sum = null
                do{
                    sum = Number(prompt("Введите сумму"))
                }while(isNaN(sum) || sum <=0)
                
                let category = prompt("Введите категорию")
                this.addExpense(titleName,sum,category)
                return "Расход добавлен"
            }
            
        }   

   
    return result
    },
    deleteExpenseById(id){
        if (id < 0){
            return "Ошибка! Неверный id"
        }

        let before = this.expenses.length

        this.expenses = this.expenses.filter(expense => expense.id !== id)

        if (this.expenses.length === before){
            return "Расход не найден"
        }

        
        

        return "Расход удалён"
    },
   getExpensesStatistic(){
        if (this.expenses.length === 0){
            return "Ошибка! Массив пустой"
        }

        let result = {}

        for (let i = 0; i < this.expenses.length; i++){
            let expense = this.expenses[i]
            let category = expense.category

            if (result[category] === undefined){
                result[category] = 0
            }

            result[category] += expense.amount
        }

        return result
    }
}

console.log("=== Тест сценариев ===");

// Добавление
expenseTracker.addExpense("Кросовки", 1500, "Обувь");
expenseTracker.addExpense("Футболки", 200, "Одежда");
expenseTracker.addExpense("Такси", 300, "Транспорт");
console.log("_______________________________")
// Вывод всех
console.log("\nВсе расходы:");
expenseTracker.printAllExpenses()
console.log("_______________________________")
// Общая сумма
console.log("\nОбщий чек:");
let test2 = expenseTracker.getTotalAmount();
console.log(test2)
console.log("_______________________________")
// Фильтр по категории
console.log("\nКатегория Одежда:");
let test3 = expenseTracker.getExpensesByCategory("Одежда")
console.log(test3)
console.log("_______________________________")
// Поиск
console.log("\nПоиск Футболки:");
let test4 = expenseTracker.findExpenseByTitle("Футболки")
console.log(test4)
console.log("_______________________________")
// Удаление
console.log("\nУдаляем id=1:");
let test5 =expenseTracker.deleteExpenseById(1)
console.log(test5)
console.log("_______________________________")
// Проверка после удаления
console.log("\nПосле удаления:");
expenseTracker.printAllExpenses();
console.log("_______________________________")
// Статистика
console.log("\nСтатистика:");
let test7 =expenseTracker.getExpensesStatistic()
console.log(test7)
console.log("_______________________________")