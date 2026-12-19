//1
let student = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 17,
    city: "Tbilisi",
    grade: 10,
    average: 9.5,
    isActive: true,
    school: "Public School"
}

// 1. for...in-ით გამოიტანეთ ყველა key და value.
for (let key in student) {
    console.log(key, student[key])
}

// 2. გამოიტანეთ მხოლოდ string ტიპის მნიშვნელობები.
for (let key in student) {
    if (typeof student[key] === "string") {
        console.log(student[key])
    }
}

// 3. გამოიტანეთ მხოლოდ number ტიპის მნიშვნელობები.
for (let key in student) {
    if (typeof student[key] === "number") {
        console.log(student[key])
    }
}

// 4. დაითვალეთ, რამდენი string ტიპის მნიშვნელობაა ობიექტში.
let stringCount = 0
for (let key in student) {
    if (typeof student[key] === "string") {
        stringCount++
    }
}
console.log(stringCount)

// 5. იპოვეთ ყველაზე დიდი რიცხვითი მნიშვნელობა.
let maxNumber = null
for (let key in student) {
    if (typeof student[key] === "number") {
        if (student[key] > maxNumber) {
            maxNumber = student[key]
        }
    }
}
console.log(maxNumber)

// 6. შეცვალეთ age და მიანიჭეთ ახალი მნიშვნელობა.
student.age = 16

// 7. დაამატეთ ახალი თვისება hobby.
student.hobby = "CS2"

// 8. წაშალეთ school.
delete student.school







//2
let player = {
    username: "Shadow",
    level: 15,
    health: 100,
    coins: 750,
    weapon: "Sword",
    isAlive: true,
    speed: 20,
    experience: 450
}

// 1. გამოიტანეთ ყველა თვისება.
for (let key in player) {
    console.log(key, player[key])
}

// 2. გამოიტანეთ მხოლოდ რიცხვითი მნიშვნელობები.
for (let key in player) {
    if (typeof player[key] === "number") {
        console.log(player[key])
    }
}

// 3. დაითვალეთ ყველა რიცხვითი მნიშვნელობის ჯამი.
let sum = 0
for (let key in player) {
    if (typeof player[key] === "number") {
        sum += player[key]
    }
}
console.log(sum)

// 4. იპოვეთ ყველაზე პატარა რიცხვითი მნიშვნელობა.
let min = Infinity
for (let key in player) {
    if (typeof player[key] === "number" && player[key] < min) {
        min = player[key]
    }
}
console.log(min)

// 5. დაითვალეთ, რამდენი მნიშვნელობაა number ტიპის.
let count = 0
for (let key in player) {
    if (typeof player[key] === "number") {
        count++
    }
}
console.log(count)

// 6. დაამატეთ armor მნიშვნელობით "Diamond".
player.armor = "Diamond"

// 7. შეცვალეთ health და მიანიჭეთ 80.
player.health = 80

// 8. წაშალეთ weapon.
delete player.weapon






//3
let restaurant = {
    name: "Food House",
    city: "Tbilisi",
    tables: 15,
    workers: 8,
    isOpen: true,
    rating: 4.8,
    phone: "555123456",
    dailyIncome: 2500,
    delivery: false
}

// 1. გამოიტანეთ ყველა key და value.
for (let key in restaurant) {
    console.log(key, restaurant[key])
}

// 2. გამოიტანეთ ყველა boolean ტიპის მნიშვნელობა.
for (let key in restaurant) {
    if (typeof restaurant[key] === "boolean") {
        console.log(restaurant[key])
    }
}

// 3. გამოიტანეთ ყველა number ტიპის მნიშვნელობა.
for (let key in restaurant) {
    if (typeof restaurant[key] === "number") {
        console.log(restaurant[key])
    }
}

// 4. დაითვალეთ რიცხვითი მნიშვნელობების ჯამი.
let sum1 = 0
for (let key in restaurant) {
    if (typeof restaurant[key] === "number") {
        sum1 += restaurant[key]
    }
}
console.log(sum1)

// 5. გამოიტანეთ მხოლოდ ის რიცხვები, რომლებიც 10-ზე მეტია.
for (let key in restaurant) {
    if (typeof restaurant[key] === "number" && restaurant[key] > 10) {
        console.log(restaurant[key])
    }
}

// 6. დაითვალეთ, რამდენი boolean ტიპის მნიშვნელობაა.
let boolCount = 0
for (let key in restaurant) {
    if (typeof restaurant[key] === "boolean") {
        boolCount++
    }
}
console.log(boolCount)

// 7. დაამატეთ country: "Georgia".
restaurant.country = "Georgia"

// 8. შეცვალეთ dailyIncome და მიანიჭეთ 3500.
restaurant.dailyIncome = 3500

// 9. წაშალეთ phone.
delete restaurant.phone






let data = {
    name: "Goga",
    age: 17,
    city: "Tbilisi",
    score1: 85,
    score2: 95,
    score3: 70,
    isStudent: true,
    isWorking: false,
    hobby: "Programming",
    experience: 2
}

// 1. ყველა key და value-ს გამოტანა
for (let key in data) {
    console.log(key, data[key])
}

// 2. string, number და boolean მნიშვნელობების დათვლა
let stringCount1 = 0
let numberCount = 0
let booleanCount = 0

for (let key in data) {
    if (typeof data[key] === "string") {
        stringCount1++
    } else if (typeof data[key] === "number") {
        numberCount++
    } else if (typeof data[key] === "boolean") {
        booleanCount++
    }
}
console.log(stringCount1, numberCount, booleanCount)

// 3. ყველა რიცხვითი მნიშვნელობის ჯამი
let sum2 = 0
for (let key in data) {
    if (typeof data[key] === "number") {
        sum2 += data[key]
    }
}
console.log(sum2)

// 4. ყველაზე დიდი რიცხვის პოვნა (Infinity-ის გარეშე)
let max = null
for (let key in data) {
    if (typeof data[key] === "number") {
        if (data[key] > max) {
            max = data[key]
        }
    }
}
console.log(max)

// 5. ყველაზე პატარა რიცხვის პოვნა (Infinity-ის გარეშე)
let min1 = null
for (let key in data) {
    if (typeof data[key] === "number") {
        if (data[key] < min1) {
            min1 = data[key]
        }
    }
}
console.log(min1)

// 6. 80-ზე მეტი რიცხვითი თვისებების გამოტანა
for (let key in data) {
    if (typeof data[key] === "number" && data[key] > 80) {
        console.log(key, data[key])
    }
}

// 7. ახალი თვისების დამატება, შეცვლა და წაშლა
data.country = "Georgia"
data.score2 = 100
delete data.isWorking

// 8. განახლებული ობიექტის გამოტანა
console.log(data)







//5
let school = {
    name: "Future School",
    city: "Tbilisi",
    studentCount: 850,
    teacherCount: 45,
    room1: 25,
    room2: 30,
    room3: 28,
    isOpen: true,
    director: "Giorgi",
    schoolAge: 15
}

// 1. გამოიტანეთ ყველა key და value.
for (let key in school) {
    console.log(key, school[key])
}

// 2. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key მთავრდება სიტყვით Count.
for (let key in school) {
    if (key.endsWith("Count")) {
        console.log(key, school[key])
    }
}

// 3. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key შეიცავს სიტყვას room.
for (let key in school) {
    if (key.includes("room")) {
        console.log(key, school[key])
    }
}

// 4. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა value არის number ტიპის.
for (let key in school) {
    if (typeof school[key] === "number") {
        console.log(key, school[key])
    }
}

// 5. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key შეიცავს ასო o-ს.
for (let key in school) {
    if (key.includes("o")) {
        console.log(key, school[key])
    }
}

// 6. დაითვალეთ, რამდენი თვისების key იწყება ასო s-ით.
let sCount = 0
for (let key in school) {
    if (key.startsWith("s")) {
        sCount++
    }
}
console.log(sCount)

// 7. დაითვალეთ ყველა იმ ოთახის ტევადობის ჯამი, რომელთა key იწყება სიტყვით room.
let roomSum = 0
for (let key in school) {
    if (key.startsWith("room")) {
        roomSum += school[key]
    }
}
console.log(roomSum)







//6
let shop = {
    name: "Tech World",
    city: "Batumi",
    phone: "555123456",
    laptopPrice: 2500,
    phonePrice: 1800,
    mousePrice: 100,
    keyboardPrice: 200,
    isOpen: true,
    owner: "Nika",
    workers: 12
}

// 1. გამოიტანეთ ყველა key და value.
for (let key in shop) {
    console.log(key, shop[key])
}

// 2. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key შეიცავს სიტყვას Price.
for (let key in shop) {
    if (key.includes("Price")) {
        console.log(key, shop[key])
    }
}

// 3. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key მთავრდება სიტყვით Price და value მეტია 500-ზე.
for (let key in shop) {
    if (key.endsWith("Price") && shop[key] > 500) {
        console.log(key, shop[key])
    }
}

// 4. გამოიტანეთ ყველა თვისება, რომლის key შეიცავს ასო o-ს.
for (let key in shop) {
    if (key.includes("o")) {
        console.log(key, shop[key])
    }
}

// 5. დაითვალეთ, რამდენი თვისების value არის string ტიპის.
let stringCount2 = 0
for (let key in shop) {
    if (typeof shop[key] === "string") {
        stringCount2++
    }
}
console.log(stringCount2)

// 6. შეკრიბეთ ყველა იმ პროდუქტის ფასი, რომელთა key მთავრდება სიტყვით Price.
let priceSum = 0
for (let key in shop) {
    if (key.endsWith("Price")) {
        priceSum += shop[key]
    }
}
console.log(priceSum)

// 7. დაამატეთ monitorPrice: 900.
shop.monitorPrice = 900

// 8. შეცვალეთ mousePrice და მიანიჭეთ 150.
shop.mousePrice = 150






//7
let player = {
    username: "Shadow",
    level: 25,
    health: 100,
    maxHealth: 150,
    coins: 500,
    weapon: "Sword",
    weaponLevel: 5,
    isAlive: true,
    armor: "Diamond",
    armorLevel: 8,
    speed: 20
}

// 1. გამოიტანეთ ყველა თვისება.
for (let key in player) {
    console.log(key, player[key])
}

// 2. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key შეიცავს სიტყვას Level.
for (let key in player) {
    if (key.includes("Level")) {
        console.log(key, player[key])
    }
}

// 3. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key იწყება ასო w-ით.
for (let key in player) {
    if (key.startsWith("w")) {
        console.log(key, player[key])
    }
}

// 4. გამოიტანეთ ყველა რიცხვითი მნიშვნელობა, რომელთა key შეიცავს სიტყვას Health.
for (let key in player) {
    if (typeof player[key] === "number" && key.includes("Health")) {
        console.log(player[key])
    }
}

// 5. დაითვალეთ იმ თვისებების რაოდენობა, რომელთა key მთავრდება სიტყვით Level.
let levelCount = 0
for (let key in player) {
    if (key.endsWith("Level")) {
        levelCount++
    }
}
console.log(levelCount)

// 6. შეკრიბეთ ყველა რიცხვითი მნიშვნელობა, რომელთა key შეიცავს სიტყვას Level.
let levelSum = 0
for (let key in player) {
    if (typeof player[key] === "number" && key.includes("Level")) {
        levelSum += player[key]
    }
}
console.log(levelSum)

// 7. გამოიტანეთ ყველა თვისება, რომლის value არის boolean.
for (let key in player) {
    if (typeof player[key] === "boolean") {
        console.log(key, player[key])
    }
}

// 8. დაამატეთ damage: 75.
player.damage = 75

// 9. წაშალეთ armor.
delete player.armor






//8
let data = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 17,
    score1: 85,
    score2: 95,
    score3: 65,
    exam1: 90,
    exam2: 75,
    isStudent: true,
    isWorking: false,
    city: "Tbilisi",
    courseName: "JavaScript",
    coursePrice: 500,
    courseDuration: 6
}

// 20. გამოიტანეთ ყველა key და value.
for (let key in data) {
    console.log(key, data[key])
}

// 21. გამოიტანეთ ყველა თვისება, რომლის key შეიცავს სიტყვას score.
for (let key in data) {
    if (key.includes("score")) {
        console.log(key, data[key])
    }
}

// 22. გამოიტანეთ ყველა თვისება, რომლის key შეიცავს სიტყვას exam.
for (let key in data) {
    if (key.includes("exam")) {
        console.log(key, data[key])
    }
}

// 23. შეკრიბეთ ყველა score-ით დაწყებული თვისების მნიშვნელობა.
let scoreSum = 0
for (let key in data) {
    if (key.startsWith("score")) {
        scoreSum += data[key]
    }
}
console.log(scoreSum)

// 24. შეკრიბეთ ყველა exam-ით დაწყებული თვისების მნიშვნელობა.
let examSum = 0
for (let key in data) {
    if (key.startsWith("exam")) {
        examSum += data[key]
    }
}
console.log(examSum)

// 25. გამოიტანეთ ყველა თვისება, რომლის key მთავრდება სიტყვით Name.
for (let key in data) {
    if (key.endsWith("Name")) {
        console.log(key, data[key])
    }
}

// 26. გამოიტანეთ ყველა თვისება, რომლის value არის string ტიპის და key შეიცავს ასო c-ს.
for (let key in data) {
    if (typeof data[key] === "string" && key.includes("c")) {
        console.log(key, data[key])
    }
}

// 27. დაითვალეთ, რამდენი რიცხვითი მნიშვნელობაა ობიექტში.
let numberCount3 = 0
for (let key in data) {
    if (typeof data[key] === "number") {
        numberCount3++
    }
}
console.log(numberCount3)

// 28. დაითვალეთ ყველა იმ თვისების რაოდენობა, რომელთა key შეიცავს ასო s-ს.
let sCount1 = 0
for (let key in data) {
    if (key.includes("s")) {
        sCount1++
    }
}
console.log(sCount1)

// 29. დაამატეთ country: "Georgia".
data.country = "Georgia"

// 30. შეცვალეთ coursePrice და მიანიჭეთ 700.
data.coursePrice = 700

// 31. წაშალეთ isWorking.
delete data.isWorking
