//1
const movie = {
    name: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    rating: 8.8,

    // 1–2. გამოაქვს ფილმის სახელი, რეჟისორი და გამოშვების წელი this-ის გამოყენებით.
    showInfo() {
        console.log(this.name, this.director, this.year)
    },

    // 3. გამოაქვს ფილმის რეიტინგი.
    showRating() {
        console.log(this.rating)
    }
}

movie.showInfo()
movie.showRating()




//2
const player = {
    username: "abyss",
    level: 4,
    score: 0,

    // 1. გამოაქვს მოთამაშის სახელი.
    play() {
        console.log(this.username)
    },

    // 2–3. მიღებულ ქულებს ამატებს მიმდინარე score-ს this-ის გამოყენებით.
    addScore(points) {
        this.score += points
    },

    // 4. გამოაქვს მოთამაშის სახელი და მიმდინარე ქულები.
    showStatus() {
        console.log(this.username, this.score)
    }
}

player.play()
player.addScore(150)
player.showStatus()



//3
const course = {
    title: "JavaScript Fundamentals",
    students: 28,
    maxStudents: 30,
    isOpen: true,

    // 1–3. ამოწმებს კურსის სტატუსს და თავისუფალ ადგილებს; თუ ადგილია, students-ს 1-ით ზრდის.
    addStudent() {
        if (this.isOpen && this.students < this.maxStudents) {
            this.students += 1
        } else {
            console.log("No spots available or course is closed")
        }
    },

    // 4. ხურავს კურსს და isOpen-ს false-ზე ცვლის.
    closeCourse() {
        this.isOpen = false
    },

    // 5. გამოაქვს კურსის სრული ინფორმაცია this-ის გამოყენებით.
    showInfo() {
        console.log(this.title, this.students, this.maxStudents, this.isOpen)
    }
}

course.showInfo()
course.addStudent()
course.addStudent()
course.addStudent()
course.closeCourse()
course.showInfo()



//4
const phone = {
    brand: "Apple",
    model: "iPhone",
    battery: 100,
    isOn: false,

    // 1–2. რთავს ტელეფონს; თუ უკვე ჩართულია, აბრუნებს შეტყობინებას.
    turnOn() {
        if (this.isOn) {
            console.log("Phone is already on")
        } else {
            this.isOn = true
            console.log("Phone turned on")
        }
    },

    // 3–5. ამცირებს ელემენტს მიღებული რაოდენობით; 0-მდე (ან ნაკლებზე) ჩამოსვლისას ავტომატურად თიშავს.
    usePhone(amount) {
        if (!this.isOn) {
            console.log("Phone is off")
            return
        }

        this.battery -= amount
        if (this.battery <= 0) {
            this.battery = 0
            this.isOn = false
            console.log("Phone's dead")
        }
    },

    // 6. გამოაქვს ტელეფონის მიმდინარე მდგომარეობა this-ის გამოყენებით.
    showInfo() {
        console.log(this.brand, this.model, this.battery + "%", this.isOn)
    }
}

phone.showInfo()
phone.turnOn()
phone.turnOn()
phone.usePhone(65)
phone.showInfo()
phone.usePhone(40)
phone.showInfo()



//5
const ticket = {
    movie: "Inception",
    price: 25,
    seat: "G12",
    isBooked: false,
    discount: 0,

    // 1–2. ჯავშნის ბილეთს; თუ უკვე დაჯავშნილია, გამოაქვს შესაბამისი შეტყობინება.
    bookTicket() {
        if (this.isBooked) {
            console.log("Ticket is already booked")
        } else {
            this.isBooked = true
            console.log("Ticket booked successfully")
        }
    },

    // 3–4. ითვლის ფასდაკლებას პროცენტის მიხედვით, ინახავს discount-ში და ანახლებს price-ს.
    applyDiscount(percent) {
        this.discount = percent
        this.price = this.price - (this.price * percent) / 100
    },

    // 5. გამოაქვს ბილეთის ყველა ინფორმაცია this-ის გამოყენებით.
    showTicket() {
        console.log(this.movie, this.price, this.seat, this.isBooked, this.discount + "%")
    }
}

ticket.showTicket()
ticket.applyDiscount(20)
ticket.bookTicket()
ticket.bookTicket()
ticket.showTicket()




//6
const order = {
    customer: "Giorgi",
    food: "Burger",
    price: 20,
    quantity: 2,
    isDelivered: false,

    // 1. ითვლის შეკვეთის სრულ ღირებულებას (ფასი * რაოდენობა) this-ის გამოყენებით.
    calculateTotal() {
        return this.price * this.quantity
    },

    // 2–3. ცვლის რაოდენობას; თუ 0 ან ნაკლებია, გამოაქვს შეცდომის შეტყობინება.
    changeQuantity(newQuantity) {
        if (newQuantity <= 0) {
            console.log("Error: quantity must be greater than 0")
            return
        }
        this.quantity = newQuantity
    },

    // 4. ამცირებს ერთეულის ფასს გადაცემული პროცენტის მიხედვით.
    applyDiscount(percent) {
        this.price -= (this.price * percent) / 100
    },

    // 5–6. ცვლის მიწოდების სტატუსს; თუ უკვე მიწოდებულია, ხელახლა მიწოდებას ბლოკავს.
    deliverOrder() {
        if (this.isDelivered) {
            console.log("Order is already delivered")
            return
        }
        this.isDelivered = true
        console.log("Order delivered")
    },

    // 7. გამოაქვს შეკვეთის სრული ინფორმაცია და საბოლოო ღირებულება.
    showOrder() {
        console.log(
            this.customer,
            this.food,
            this.price,
            this.quantity,
            this.isDelivered,
            "Total:",
            this.calculateTotal()
        )
    }
}

order.showOrder()
order.changeQuantity(0)
order.changeQuantity(3)
order.applyDiscount(15)
order.deliverOrder()
order.deliverOrder()
order.showOrder()



//7
const character = {
    name: "Executor",
    health: 100,
    energy: 100,
    level: 1,
    experience: 0,

    // 1–3. ამოწმებს ენერგიას; თუ საკმარისია, აკლებს ენერგიას და ზრდის გამოცდილებას.
    attack(energyCost) {
        if (this.energy < energyCost) {
            console.log("Not enough energy to attack")
            return
        }
        this.energy = this.energy - energyCost
        this.experience = this.experience + 35
        console.log("Attack succeeded")
    },

    // 4. ზრდის ენერგიას 20-ით, მაგრამ 100-ს არ აჭარბებს.
    rest() {
        this.energy = this.energy + 20
        if (this.energy > 100) {
            this.energy = 100
        }
    },

    // 5–6. აკლებს ჯანმრთელობას; 0-ზე ჩამოსვლისას პერსონაჟი დამარცხებულად ითვლება.
    takeDamage(damage) {
        this.health -= damage
        if (this.health <= 0) {
            this.health = 0
            console.log("Character defeated")
        }
    },

    // 7. თუ გამოცდილება >= 100, ზრდის დონეს 1-ით და აკლებს 100-ს.
    levelUp() {
        if (this.experience >= 100) {
            this.level += 1
            this.experience = this.experience - 100
            console.log("Level up! New level:", this.level)
        }
    },

    // 8. გამოაქვს პერსონაჟის ყველა მონაცემი this-ის გამოყენებით.
    showStats() {
        console.log(this.name, this.health, this.energy, this.level, this.experience)
    }
}

character.showStats()
character.attack(40)
character.attack(40)
character.attack(40)
character.levelUp()
character.rest()
character.takeDamage(120)
character.showStats()




//8
let students = [
    { name: "Giorgi", age: 19, grades: [85, 92, 78], faculty: "IT", isActive: true },
    { name: "Nino", age: 21, grades: [95, 88, 91], faculty: "Medicine", isActive: true },
    { name: "Luka", age: 20, grades: [65, 70, 72], faculty: "IT", isActive: false },
    { name: "Ana", age: 22, grades: [90, 96, 94], faculty: "Law", isActive: true },
    { name: "David", age: 18, grades: [55, 68, 75], faculty: "IT", isActive: true },
    { name: "Mariam", age: 23, grades: [82, 85, 89], faculty: "Medicine", isActive: false }
]

// 1. filter-ით ვიღებთ მხოლოდ აქტიურ IT ფაკულტეტის სტუდენტებს.
const activeItStudents = students.filter(student => student.isActive && student.faculty === "IT")
console.log(activeItStudents)

// 2. მიღებული სიის map-ით ვქმნით ახალ მასივს სახელით და ქულების ჯამით (spread-ის გარეშე).
const activeItTotals = activeItStudents.map(student => {
    let totalGrades = 0
    for (let grade of student.grades) {
        totalGrades = totalGrades + grade
    }
    return {
        name: student.name,
        totalGrades: totalGrades
    }
})
console.log(activeItTotals)

// 3. filter + every-ით ვპოულობთ სტუდენტებს, რომელთა ყველა ქულა 70-ზე მეტია.
const studentsAbove70 = students.filter(student => student.grades.every(grade => grade > 70))
console.log(studentsAbove70)

// 4. some-ით ვამოწმებთ, აქვს თუ არა რომელიმე სტუდენტს ერთ საგანში მაინც 95-ზე მეტი ქულა.
const hasGradeOver95 = students.some(student => student.grades.some(grade => grade > 95))
console.log(hasGradeOver95)

// 5. find + every-ით ვპოულობთ პირველ სტუდენტს, რომლის ყველა ქულა 80-ზე მეტია.
const firstAllAbove80 = students.find(student => student.grades.every(grade => grade > 80))
console.log(firstAllAbove80)




//9
let players = [
    { name: "Giorgi", position: "Forward", age: 24, goals: 18, assists: 7, injured: false },
    { name: "Luka", position: "Midfielder", age: 27, goals: 8, assists: 15, injured: false },
    { name: "Nika", position: "Defender", age: 29, goals: 2, assists: 4, injured: true },
    { name: "David", position: "Forward", age: 21, goals: 12, assists: 9, injured: false },
    { name: "Saba", position: "Goalkeeper", age: 25, goals: 0, assists: 1, injured: false },
    { name: "Ana", position: "Midfielder", age: 23, goals: 10, assists: 12, injured: true },
    { name: "Mate", position: "Forward", age: 26, goals: 21, assists: 5, injured: false }
]

// 1. filter-ით ვიღებთ მხოლოდ ჯანმრთელ თავდამსხმელებს.
const healthyForwards = players.filter(player => !player.injured && player.position === "Forward")
console.log(healthyForwards)

// 2. map-ით ვქმნით ახალ მასივს თითოეული მოთამაშის სახელითა და გოლებისა და ასისტების ჯამით.
const playerContributions = players.map(player => ({
    name: player.name,
    totalContributions: player.goals + player.assists
}))
console.log(playerContributions)

// 3. filter-ით ვიღებთ მოთამაშეებს, რომლებსაც 10-ზე მეტი გოლი და 5-ზე მეტი ასისტი აქვთ.
const prolificPlayers = players.filter(player => player.goals > 10 && player.assists > 5)
console.log(prolificPlayers)

// 4. some-ით ვამოწმებთ, არის თუ არა დაშავებული მოთამაშე 10-ზე მეტი გოლით.
const hasInjuredHighScorer = players.some(player => player.injured && player.goals > 10)
console.log(hasInjuredHighScorer)

// 5. every-ით ვამოწმებთ, ყველა მეკარე ჯანმრთელია თუ არა (ჯერ ვფილტრავთ მეკარეებს).
const goalkeepers = players.filter(player => player.position === "Goalkeeper")
const allGoalkeepersHealthy = goalkeepers.every(keeper => !keeper.injured)
console.log(allGoalkeepersHealthy)

// 6. find-ით ვპოულობთ პირველ Midfielder მოთამაშეს, რომელსაც 10-ზე მეტი ასისტი აქვს.
const playmakerMidfielder = players.find(player => player.position === "Midfielder" && player.assists > 10)
console.log(playmakerMidfielder)