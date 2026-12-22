//1
const products = [
    { name: "Laptop", price: 2500, category: "Electronics", stock: 5 },
    { name: "Phone", price: 1200, category: "Electronics", stock: 0 },
    { name: "Book", price: 30, category: "Education", stock: 12 },
    { name: "Keyboard", price: 150, category: "Electronics", stock: 8 },
    { name: "Notebook", price: 15, category: "Education", stock: 0 }
]

// 1. forEach-ის გამოყენებით გამოიტანეთ ყველა პროდუქტის სახელი და ფასი.
products.forEach(product => console.log(product.name, product.price))

// 2. filter-ით შექმენით ახალი მასივი, რომელშიც მხოლოდ საწყობში არსებული პროდუქტები იქნება.
const inStockProducts = products.filter(product => product.stock > 0)
console.log(inStockProducts)

// 3. map-ით შექმენით ახალი მასივი, სადაც თითოეული პროდუქტის ფასი 10%-ით გაზრდილი იქნება.
const increasedPrices = products.map(product => ({
    name: product.name,
    price: product.price * 1.1,
    category: product.category,
    stock: product.stock
}))
console.log(increasedPrices)

// 4. find-ით იპოვეთ პროდუქტი სახელად "Book".
const book = products.find(product => product.name === "Book")
console.log(book)

// 5. some-ით შეამოწმეთ, არსებობს თუ არა ისეთი პროდუქტი, რომლის მარაგი 0-ია.
const hasOutOfStock = products.some(product => product.stock === 0)
console.log(hasOutOfStock)

// 6. every-ით შეამოწმეთ, ყველა პროდუქტის ფასი 10-ზე მეტია თუ არა.
const allAboveTen = products.every(product => product.price > 10)
console.log(allAboveTen)

// 7. for...in-ის გამოყენებით გამოიტანეთ პირველი პროდუქტის ყველა Key და Value.
for (let key in products[0]) {
    console.log(key, products[0][key])
}





//2
const students = [
    { name: "Goga", age: 16, grade: 95, subject: "JavaScript" },
    { name: "Nika", age: 17, grade: 72, subject: "Python" },
    { name: "Ana", age: 16, grade: 88, subject: "JavaScript" },
    { name: "Luka", age: 18, grade: 45, subject: "Python" },
    { name: "Mari", age: 17, grade: 100, subject: "JavaScript" }
]

// 1. forEach-ით გამოიტანეთ თითოეული მოსწავლის სახელი და შეფასება.
students.forEach(student => console.log(student.name, student.grade))

// 2. filter-ით მიიღეთ მოსწავლეები, რომელთა შეფასება 80-ზე მეტია.
const topStudents = students.filter(student => student.grade > 80)
console.log(topStudents)

// 3. map-ით შექმენით ახალი მასივი, სადაც თითოეულ მოსწავლეს ექნება მხოლოდ name და grade.
const nameAndGrade = students.map(student => ({
    name: student.name,
    grade: student.grade
}))
console.log(nameAndGrade)

// 4. find-ით იპოვეთ პირველი მოსწავლე, რომელიც Python-ს სწავლობს.
const pythonStudent = students.find(student => student.subject === "Python")
console.log(pythonStudent)

// 5. some-ით შეამოწმეთ, არსებობს თუ არა მოსწავლე, რომელსაც 50-ზე ნაკლები ქულა აქვს.
const hasLowGrade = students.some(student => student.grade < 50)
console.log(hasLowGrade)

// 6. every-ით შეამოწმეთ, ყველა მოსწავლე 15 წელზე უფროსია თუ არა.
const allOlderThan15 = students.every(student => student.age > 15)
console.log(allOlderThan15)

// 7. for...in-ით გამოიტანეთ მესამე მოსწავლის ყველა თვისება.
for (let key in students[2]) {
    console.log(key, students[2][key])
}





//3
const cars = [
    { brand: "BMW", model: "M5", year: 2020, price: 45000, automatic: true },
    { brand: "Mercedes", model: "C63", year: 2018, price: 38000, automatic: true },
    { brand: "Toyota", model: "Camry", year: 2022, price: 28000, automatic: false },
    { brand: "Audi", model: "RS7", year: 2021, price: 60000, automatic: true },
    { brand: "Honda", model: "Civic", year: 2015, price: 12000, automatic: false }
]

// 1. forEach-ით გამოიტანეთ თითოეული მანქანის სრული ინფორმაცია.
cars.forEach(car => console.log(car.brand, car.model, car.year, car.price, car.automatic))

// 2. filter-ით მიიღეთ 2020 წლის ან უფრო ახალი მანქანები.
const recentCars = cars.filter(car => car.year >= 2020)
console.log(recentCars)

// 3. filter-ით მიიღეთ მხოლოდ ავტომატური გადაცემათა კოლოფის მქონე მანქანები.
const automaticCars = cars.filter(car => car.automatic)
console.log(automaticCars)

// 4. map-ით შექმენით მასივი, რომელშიც თითოეული მანქანა წარმოდგენილი იქნება ასეთი ტექსტით: "BMW M5 - 45000$".
const carLabels = cars.map(car => car.brand + " " + car.model + " - " + car.price + "$")
console.log(carLabels)

// 5. find-ით იპოვეთ Toyota-ს მანქანა.
const toyotaCar = cars.find(car => car.brand === "Toyota")
console.log(toyotaCar)

// 6. some-ით შეამოწმეთ, არსებობს თუ არა 50 000-ზე ძვირადღირებული მანქანა.
const hasExpensiveCar = cars.some(car => car.price > 50000)
console.log(hasExpensiveCar)

// 7. every-ით შეამოწმეთ, ყველა მანქანა 2010 წლის შემდეგ არის გამოშვებული?
const allAfter2010 = cars.every(car => car.year > 2010)
console.log(allAfter2010)

// 8. for...in-ით გამოიტანეთ ყველაზე ძვირადღირებული მანქანის ყველა თვისება.
let mostExpensiveCar = null
for (let i = 0; i < cars.length; i++) {
    if (mostExpensiveCar === null || cars[i].price > mostExpensiveCar.price) {
        mostExpensiveCar = cars[i]
    }
}
for (let key in mostExpensiveCar) {
    console.log(key, mostExpensiveCar[key])
}




//4
const games = [
    { title: "Minecraft", rating: 9.5, players: 120000, genre: "Adventure" },
    { title: "GTA V", rating: 9.2, players: 95000, genre: "Action" },
    { title: "FIFA", rating: 7.8, players: 70000, genre: "Sports" },
    { title: "CS2", rating: 8.7, players: 150000, genre: "Shooter" },
    { title: "Fortnite", rating: 8.9, players: 200000, genre: "Action" }
]

// 1. forEach-ით გამოიტანეთ ყველა თამაშის სახელი და რეიტინგი.
games.forEach(game => console.log(game.title, game.rating))

// 2. filter-ით მიიღეთ თამაშები, რომელთა რეიტინგი 9-ზე მეტია.
const topRatedGames = games.filter(game => game.rating > 9)
console.log(topRatedGames)

// 3. map-ით შექმენით ახალი მასივი, სადაც ყველა თამაშის რეიტინგს 0.5 დაემატება.
const boostedGames = games.map(game => ({
    title: game.title,
    rating: game.rating + 0.5,
    players: game.players,
    genre: game.genre
}))
console.log(boostedGames)

// 4. find-ით იპოვეთ თამაში, რომლის ჟანრია "Shooter".
const shooterGame = games.find(game => game.genre === "Shooter")
console.log(shooterGame)

// 5. some-ით შეამოწმეთ, არსებობს თუ არა თამაში, რომელსაც 100 000-ზე მეტი მოთამაშე ჰყავს.
const hasPopularGame = games.some(game => game.players > 100000)
console.log(hasPopularGame)

// 6. every-ით შეამოწმეთ, ყველა თამაშის რეიტინგი 7-ზე მეტია თუ არა.
const allAboveSeven = games.every(game => game.rating > 7)
console.log(allAboveSeven)

// 7. ყველაზე მაღალი რეიტინგის მქონე თამაშის პოვნა და for...in-ით მისი თვისებების გამოტანა.
let bestGame = null
for (let game of games) {
    if (bestGame === null || game.rating > bestGame.rating) {
        bestGame = game
    }
}
for (let key in bestGame) {
    console.log(key, bestGame[key])
}





//5
const rooms = [
    { room: 101, type: "Standard", price: 100, booked: true, guests: 2 },
    { room: 102, type: "VIP", price: 300, booked: false, guests: 0 },
    { room: 103, type: "Standard", price: 120, booked: false, guests: 0 },
    { room: 104, type: "Luxury", price: 500, booked: true, guests: 4 },
    { room: 105, type: "VIP", price: 350, booked: true, guests: 3 }
]

// 1. forEach-ით გამოიტანეთ ყველა ოთახის ნომერი, ტიპი და ფასი.
rooms.forEach(item => console.log(item.room, item.type, item.price))

// 2. filter-ით მიიღეთ მხოლოდ თავისუფალი ოთახები.
const freeRooms = rooms.filter(item => !item.booked)
console.log(freeRooms)

// 3. filter-ით მიიღეთ ყველა დაჯავშნილი ოთახი, რომელშიც 2-ზე მეტი სტუმარია.
const busyRoomsOver2 = rooms.filter(item => item.booked && item.guests > 2)
console.log(busyRoomsOver2)

// 4. map-ით შექმენით ახალი მასივი, სადაც თითოეული ოთახი წარმოდგენილი იქნება ტექსტით: "Room 101 - Standard - 100$".
const roomLabels = rooms.map(item => "Room " + item.room + " - " + item.type + " - " + item.price + "$")
console.log(roomLabels)

// 5. find-ით იპოვეთ პირველი VIP ოთახი.
const firstVip = rooms.find(item => item.type === "VIP")
console.log(firstVip)

// 6. some-ით შეამოწმეთ, არსებობს თუ არა ოთახი, რომლის ფასიც 400-ზე მეტია.
const hasOver400 = rooms.some(item => item.price > 400)
console.log(hasOver400)

// 7. every-ით შეამოწმეთ, ყველა ოთახის ფასი 50-ზე მეტია თუ არა.
const allOver50 = rooms.every(item => item.price > 50)
console.log(allOver50)

// 8. for...in-ით გამოიტანეთ მეოთხე ოთახის ყველა Key და Value.
for (let key in rooms[3]) {
    console.log(key, rooms[3][key])
}

// 9. filter-ით მიიღეთ მხოლოდ თავისუფალი VIP ოთახები.
const freeVipRooms = rooms.filter(item => !item.booked && item.type === "VIP")
console.log(freeVipRooms)

// 10. map-ით შექმენით ახალი მასივი, სადაც ყველა ოთახის ფასი 20-ით იქნება გაზრდილი.
const raisedRooms = rooms.map(item => ({
    room: item.room,
    type: item.type,
    price: item.price + 20,
    booked: item.booked,
    guests: item.guests
}))
console.log(raisedRooms)






//6
const products1 = [
    { name: "Laptop", price: 2500, category: "Electronics", stock: 4, rating: 4.8 },
    { name: "Phone", price: 1200, category: "Electronics", stock: 0, rating: 4.5 },
    { name: "Book", price: 30, category: "Education", stock: 20, rating: 4.9 },
    { name: "Keyboard", price: 150, category: "Electronics", stock: 7, rating: 3.8 },
    { name: "Chair", price: 400, category: "Furniture", stock: 3, rating: 4.2 },
    { name: "Desk", price: 700, category: "Furniture", stock: 0, rating: 4.6 },
    { name: "Mouse", price: 80, category: "Electronics", stock: 15, rating: 4.7 }
]

// 1. filter-ით მიიღეთ ყველა პროდუქტი, რომელიც საწყობშია და მისი რეიტინგი 4.5-ზე მეტია.
const topInStock = products1.filter(product => product.stock > 0 && product.rating > 4.5)
console.log(topInStock)

// 2. map-ით შექმენით ახალი მასივი, სადაც თითოეული პროდუქტის ფასი 15%-ით იქნება გაზრდილი.
const raisedProducts = products1.map(product => ({
    name: product.name,
    price: product.price * 1.15,
    category: product.category,
    stock: product.stock,
    rating: product.rating
}))
console.log(raisedProducts)

// 3. filter-ით მიიღეთ Electronics კატეგორიის პროდუქტები, რომელთა ფასი 1000-ზე ნაკლებია.
const cheapElectronics = products1.filter(product => product.category === "Electronics" && product.price < 1000)
console.log(cheapElectronics)

// 4. find-ით იპოვეთ პირველი პროდუქტი, რომლის მარაგიც 10-ზე მეტია.
const highStockProduct = products1.find(product => product.stock > 10)
console.log(highStockProduct)

// 5. findIndex-ით იპოვეთ პროდუქტის ინდექსი, რომლის სახელია "Desk".
const deskIndex = products.findIndex(product => product.name === "Desk")
console.log(deskIndex)

// 6. some-ით შეამოწმეთ, არსებობს თუ არა ისეთი პროდუქტი, რომლის რეიტინგი 4.9-ია.
const has49Rating = products1.some(product => product.rating === 4.9)
console.log(has49Rating)

// 7. every-ით შეამოწმეთ, ყველა პროდუქტს აქვს თუ არა 0-ზე მეტი ფასი.
const allPositivePrices = products1.every(product => product.price > 0)
console.log(allPositivePrices)

// 8. forEach-ით გამოთვალეთ თითოეული პროდუქტის საერთო ღირებულება საწყობში და გამოიტანეთ სახელთან ერთად.
products1.forEach(product => console.log(product.name, product.price * product.stock))

// 9. for...in-ით გამოიტანეთ ყველა თვისება იმ პროდუქტისა, რომელსაც ყველაზე მაღალი ფასი აქვს.
let mostExpensiveProduct = null
for (let product of products1) {
    if (mostExpensiveProduct === null || product.price > mostExpensiveProduct.price) {
        mostExpensiveProduct = product
    }
}
for (let key in mostExpensiveProduct) {
    console.log(key, mostExpensiveProduct[key])
}




//7
const players = [
    { name: "Giorgi", age: 24, position: "Forward", goals: 18, assists: 7, salary: 5000, injured: false },
    { name: "Nika", age: 27, position: "Midfielder", goals: 8, assists: 15, salary: 4500, injured: false },
    { name: "Luka", age: 21, position: "Defender", goals: 2, assists: 4, salary: 3000, injured: true },
    { name: "Data", age: 29, position: "Forward", goals: 22, assists: 5, salary: 7000, injured: false },
    { name: "Ana", age: 23, position: "Midfielder", goals: 6, assists: 12, salary: 4000, injured: false },
    { name: "Mari", age: 25, position: "Defender", goals: 1, assists: 8, salary: 3500, injured: true },
    { name: "Saba", age: 20, position: "Forward", goals: 11, assists: 3, salary: 3800, injured: false }
]

// 1. მიიღეთ ყველა ჯანმრთელი თავდამსხმელი, რომელსაც 10-ზე მეტი გოლი აქვს გატანილი.
const topHealthyForwards = players.filter(player => !player.injured && player.position === "Forward" && player.goals > 10)
console.log(topHealthyForwards)

// 2. მიიღეთ ნახევარმცველები, რომლებსაც 10-ზე მეტი საგოლე გადაცემა აქვთ.
const topMidfielders = players.filter(player => player.position === "Midfielder" && player.assists > 10)
console.log(topMidfielders)

// 3. შექმენით ახალი მასივი, სადაც თითოეულ ფეხბურთელს დაემატება totalContribution (გოლები + საგოლე გადაცემები).
const playersWithContribution = players.map(player => ({
    name: player.name,
    age: player.age,
    position: player.position,
    goals: player.goals,
    assists: player.assists,
    salary: player.salary,
    injured: player.injured,
    totalContribution: player.goals + player.assists
}))
console.log(playersWithContribution)

// 4. შექმენით ახალი მასივი, რომელშიც მხოლოდ ფეხბურთელების სახელები და პოზიციები იქნება.
const namesAndPositions = players.map(player => ({
    name: player.name,
    position: player.position
}))
console.log(namesAndPositions)

// 5. იპოვეთ პირველი ფეხბურთელი, რომელსაც 20-ზე მეტი გოლი აქვს გატანილი.
const scorerOver20 = players.find(player => player.goals > 20)
console.log(scorerOver20)

// 6. იპოვეთ ყველაზე დაბალი ხელფასის მქონე ფეხბურთელის ინდექსი.
let lowestSalaryIndex = null
for (let i = 0; i < players.length; i++) {
    if (lowestSalaryIndex === null || players[i].salary < players[lowestSalaryIndex].salary) {
        lowestSalaryIndex = i
    }
}
console.log(lowestSalaryIndex)

// 7. შეამოწმეთ, არსებობს თუ არა ფეხბურთელი, რომელსაც 15-ზე მეტი გოლი და 10-ზე მეტი საგოლე გადაცემა აქვს.
const hasStarPlayer = players.some(player => player.goals > 15 && player.assists > 10)
console.log(hasStarPlayer)

// 8. შეამოწმეთ, ყველა ფეხბურთელის ხელფასი 3000-ზე მეტია თუ არა.
const allSalariesOver3000 = players.every(player => player.salary > 3000)
console.log(allSalariesOver3000)

// 9. გამოიტანეთ ყველა ფეხბურთელის სახელი და მისი ჯამური შედეგი (გოლები + საგოლე გადაცემები).
players.forEach(player => console.log(player.name, player.goals + player.assists))

// 10. for...in-ით გამოიტანეთ ყველა თვისება იმ ფეხბურთელისა, რომელსაც ყველაზე მეტი გოლი აქვს.
let topScorer = null
for (let player of players) {
    if (topScorer === null || player.goals > topScorer.goals) {
        topScorer = player
    }
}
for (let key in topScorer) {
    console.log(key, topScorer[key])
}

// 11. შექმენით ახალი მასივი, სადაც ყველა ფეხბურთელის ხელფასი 20%-ით გაიზრდება.
const raisedSalaries = players.map(player => ({
    name: player.name,
    age: player.age,
    position: player.position,
    goals: player.goals,
    assists: player.assists,
    salary: player.salary * 1.2,
    injured: player.injured
}))
console.log(raisedSalaries)

// 12. მიიღეთ ყველა ფეხბურთელი, რომელიც ან თავდამსხმელია, ან ნახევარმცველი, მაგრამ ტრავმირებული არ არის.
const healthyAttackAndMid = players.filter(player => (player.position === "Forward" || player.position === "Midfielder") && !player.injured)
console.log(healthyAttackAndMid)
56