// 1)
let products = [
    "Laptop",
    "Phone",
    "Tablet",
    "Headphones",
    "Monitor",
    "Keyboard",
    "Mouse",
    "Smartwatch"
]

let prices = [2500, 1200, 800, 150, 900, 100, 50, 300]

let quantities = [5, 12, 3, 20, 0, 15, 30, 8]

// 1. forEach()-ის გამოყენებით გამოიტანეთ თითოეული პროდუქტის სახელი, ფასი და რაოდენობა.
products.forEach((product, i) => {
    console.log(product, prices[i], quantities[i])
})

// 2. map()-ის გამოყენებით შექმენით ახალი მასივი, სადაც თითოეული პროდუქტის ფასი გაზრდილი იქნება 15%-ით.
let increasedPrices = prices.map(price => price * 1.15)

// 3. filter()-ის გამოყენებით მიიღეთ მხოლოდ ის პროდუქტები, რომელთა ფასი 500-ზე მეტია.
let expensiveProducts = products.filter((product, i) => prices[i] > 500)

// 4. filter()-ის გამოყენებით მიიღეთ პროდუქტები, რომელთა რაოდენობა 5-ზე მეტია.
let highQuantityProducts = products.filter((product, i) => quantities[i] > 5)

// 5. find()-ის გამოყენებით იპოვეთ პირველი პროდუქტი, რომლის ფასი 1000-ზე მეტია.
let firstOver1000Product = products.find((product, i) => prices[i] > 1000)

// 6. findIndex()-ის გამოყენებით იპოვეთ იმ პროდუქტის ინდექსი, რომლის რაოდენობა 0-ის ტოლია.
let zeroQuantityIndex = quantities.findIndex(qty => qty === 0)

// 7. some()-ის გამოყენებით შეამოწმეთ, არსებობს თუ არა პროდუქტი, რომლის ფასი 2000-ზე მეტია.
let hasOver2000Price = prices.some(price => price > 2000)

// 8. every()-ის გამოყენებით შეამოწმეთ, ყველა პროდუქტის რაოდენობა 0-ზე მეტია თუ არა.
let allQuantitiesAboveZero = quantities.every(q => q > 0)

// 9. საბოლოოდ, გამოიტანეთ ყველა მიღებული შედეგი კონსოლში.
console.log(increasedPrices)
console.log(expensiveProducts)
console.log(highQuantityProducts)
console.log(firstOver1000Product)
console.log(zeroQuantityIndex)
console.log(hasOver2000Price)
console.log(allQuantitiesAboveZero)


// 2)
let students = [
    "Goga",
    "Nika",
    "Saba",
    "Dachi",
    "Ana",
    "Luka",
    "Mariam",
    "Giorgi"
]

let scores = [95, 67, 42, 88, 100, 55, 73, 35]

let attendance = [90, 75, 60, 95, 100, 80, 85, 50]

// 1. forEach()-ის გამოყენებით გამოიტანეთ თითოეული მოსწავლის სახელი, ქულა და დასწრების პროცენტი.
students.forEach((student, i) => {
    console.log(student, scores[i], attendance[i] + "%")
})

// 2. map()-ის გამოყენებით შექმენით ახალი მასივი, სადაც თითოეული მოსწავლის ქულას დამატებული ექნება 5 ბონუს ქულა.
let bonusScores = scores.map(score => score + 5)

// 3. filter()-ის გამოყენებით მიიღეთ იმ მოსწავლეების სახელები, რომლებმაც 70-ზე მეტი ქულა მიიღეს.
let highScoreStudents = students.filter((student, i) => scores[i] > 70)

// 4. filter()-ის გამოყენებით მიიღეთ იმ მოსწავლეების სახელები, რომელთა დასწრება 80%-ზე მეტია.
let highAttendanceStudents = students.filter((student, i) => attendance[i] > 80)

// 5. find()-ის გამოყენებით იპოვეთ პირველი მოსწავლე, რომელმაც 90-ზე მეტი ქულა მიიღო.
let firstOver90Student = students.find((student, i) => scores[i] > 90)

// 6. findIndex()-ის გამოყენებით იპოვეთ იმ მოსწავლის ინდექსი, რომლის ქულაც 50-ზე ნაკლებია.
let firstBelow50Index = scores.findIndex(score => score < 50)

// 7. some()-ის გამოყენებით შეამოწმეთ, არის თუ არა ისეთი მოსწავლე, რომელსაც 100 ქულა აქვს მიღებული.
let hasPerfectScore = scores.some(score => score === 100)

// 8. every()-ის გამოყენებით შეამოწმეთ, ყველა მოსწავლეს აქვს თუ არა 50-ზე მეტი ქულა.
let allScoresOver50 = scores.every(score => score > 50)

// 9. every()-ის გამოყენებით შეამოწმეთ, ყველა მოსწავლის დასწრება 60%-ზე მეტია თუ არა.
let allAttendanceOver60 = attendance.every(att => att > 60)

console.log(bonusScores)
console.log(highScoreStudents)
console.log(highAttendanceStudents)
console.log(firstOver90Student)
console.log(firstBelow50Index)
console.log(hasPerfectScore)
console.log(allScoresOver50)
console.log(allAttendanceOver60)


// 3)
let movies = [
    "Interstellar",
    "Inception",
    "Avatar",
    "Titanic",
    "Joker",
    "Gladiator",
    "Coco",
    "Batman"
]

let ticketPrices = [25, 20, 30, 15, 18, 22, 12, 28]

let availableSeats = [0, 12, 5, 20, 8, 3, 15, 0]

let ratings = [9.2, 8.8, 7.9, 7.5, 8.4, 8.6, 8.1, 9.0]

// 1. forEach()-ით გამოიტანეთ თითოეული ფილმის სახელი, ბილეთის ფასი, თავისუფალი ადგილების რაოდენობა და რეიტინგი.
movies.forEach((movie, i) => {
    console.log(movie, ticketPrices[i], availableSeats[i], ratings[i])
})

// 2. map()-ით შექმენით ახალი მასივი, სადაც თითოეული ბილეთის ფასი გაზრდილი იქნება 20%-ით.
let increasedTicketPrices = ticketPrices.map(price => price * 1.2)

// 3. filter()-ით მიიღეთ ფილმები, რომელთა რეიტინგი 8.5-ზე მეტია.
let highRatingMovies = movies.filter((movie, i) => ratings[i] > 8.5)

// 4. filter()-ით მიიღეთ ფილმები, რომლებსაც 5-ზე მეტი თავისუფალი ადგილი აქვთ.
let highSeatMovies = movies.filter((movie, i) => availableSeats[i] > 5)

// 5. find()-ით იპოვეთ პირველი ფილმი, რომლის ფასი 20 ლარზე ნაკლებია.
let firstUnder20Movie = movies.find((movie, i) => ticketPrices[i] < 20)

// 6. findIndex()-ით იპოვეთ ფილმის ინდექსი, რომელსაც თავისუფალი ადგილები აღარ აქვს.
let soldOutIndex = availableSeats.findIndex(seats => seats === 0)

// 7. some()-ით შეამოწმეთ, არსებობს თუ არა ფილმი, რომლის რეიტინგი 9-ზე მეტია.
let hasRatingOver9 = ratings.some(rating => rating > 9)

// 8. every()-ით შეამოწმეთ, ყველა ფილმის ბილეთი 10 ლარზე მეტი ღირს თუ არა.
let allTicketPricesOver10 = ticketPrices.every(price => price > 10)

// 9. every()-ით შეამოწმეთ, ყველა ფილმს აქვს თუ არა თავისუფალი ადგილი.
let allMoviesHaveSeats = availableSeats.every(seats => seats > 0)

console.log(increasedTicketPrices)
console.log(highRatingMovies)
console.log(highSeatMovies)
console.log(firstUnder20Movie)
console.log(soldOutIndex)
console.log(hasRatingOver9)
console.log(allTicketPricesOver10)
console.log(allMoviesHaveSeats)


// 4)
let teams = [
    "Real Madrid",
    "Barcelona",
    "Manchester City",
    "Liverpool",
    "Arsenal",
    "Bayern",
    "PSG",
    "Inter"
]

let points = [75, 68, 82, 70, 65, 77, 60, 73]

let goals = [60, 55, 72, 58, 49, 63, 52, 57]

let wins = [24, 21, 26, 22, 20, 23, 18, 22]

// 1. forEach()-ით გამოიტანეთ თითოეული გუნდის სახელი, ქულები, გატანილი გოლები და მოგებების რაოდენობა.
teams.forEach((team, i) => {
    console.log(team, points[i], goals[i], wins[i])
})

// 2. map()-ით შექმენით ახალი მასივი, სადაც თითოეულ გუნდს დაემატება 3 ბონუს ქულა.
let bonusPoints = points.map(pts => pts + 3)

// 3. filter()-ით მიიღეთ გუნდები, რომლებსაც 70-ზე მეტი ქულა აქვთ.
let highPointsTeams = teams.filter((team, i) => points[i] > 70)

// 4. filter()-ით მიიღეთ გუნდები, რომლებმაც 60-ზე მეტი გოლი გაიტანეს.
let highGoalsTeams = teams.filter((team, i) => goals[i] > 60)

// 5. find()-ით იპოვეთ პირველი გუნდი, რომელსაც 75-ზე მეტი ქულა აქვს.
let firstOver75Team = teams.find((team, i) => points[i] > 75)

// 6. findIndex()-ით იპოვეთ გუნდის ინდექსი, რომელსაც ყველაზე ნაკლები ქულა აქვს (გამოიყენეთ კონკრეტული მინიმალური მნიშვნელობა მოცემული სიიდან).
let minPointsIndex = points.findIndex(pts => pts === 60)

// 7. some()-ით შეამოწმეთ, არსებობს თუ არა გუნდი, რომელსაც 25-ზე მეტი მოგება აქვს.
let hasOver25Wins = wins.some(w => w > 25)

// 8. every()-ით შეამოწმეთ, ყველა გუნდს აქვს თუ არა 50-ზე მეტი გატანილი გოლი.
let allGoalsOver50 = goals.every(g => g > 50)

// 9. every()-ით შეამოწმეთ, ყველა გუნდს აქვს თუ არა მინიმუმ 18 მოგება.
let allWinsAtLeast18 = wins.every(w => w >= 18)

console.log(bonusPoints)
console.log(highPointsTeams)
console.log(highGoalsTeams)
console.log(firstOver75Team)
console.log(minPointsIndex)
console.log(hasOver25Wins)
console.log(allGoalsOver50)
console.log(allWinsAtLeast18)


// 5)
let games = [
    "Minecraft",
    "GTA V",
    "Fortnite",
    "FIFA",
    "Valorant",
    "Roblox",
    "Cyberpunk",
    "The Witcher"
]

let gamePrices = [30, 40, 0, 50, 0, 0, 60, 45]

let gameRatings = [9.0, 9.5, 8.2, 7.8, 8.7, 7.5, 8.9, 9.3]

let downloads = [1000, 950, 2000, 800, 1500, 3000, 600, 750]

// 1. forEach()-ით გამოიტანეთ ყველა თამაშის ინფორმაცია.
games.forEach((game, i) => {
    console.log(game, gamePrices[i], gameRatings[i], downloads[i])
})

// 2. map()-ით შექმენით ახალი მასივი, სადაც თითოეული თამაშის რეიტინგი გაზრდილი იქნება 0.5-ით.
let increasedGameRatings = gameRatings.map(rating => rating + 0.5)

// 3. filter()-ით მიიღეთ თამაშები, რომელთა რეიტინგი 8.5-ზე მეტია.
let highRatingGames = games.filter((game, i) => gameRatings[i] > 8.5)

// 4. filter()-ით მიიღეთ უფასო თამაშები.
let freeGames = games.filter((game, i) => gamePrices[i] === 0)

// 5. filter()-ით მიიღეთ თამაშები, რომელთა ჩამოტვირთვების რაოდენობა 1000-ზე მეტია.
let highDownloadGames = games.filter((game, i) => downloads[i] > 1000)

// 6. find()-ით იპოვეთ პირველი თამაში, რომლის რეიტინგი 9-ზე მეტია.
let firstOver9RatingGame = games.find((game, i) => gameRatings[i] > 9)

// 7. findIndex()-ით იპოვეთ პირველი თამაშის ინდექსი, რომლის ფასიც 0-ის ტოლია.
let firstFreeGameIndex = gamePrices.findIndex(price => price === 0)

// 8. some()-ით შეამოწმეთ, არსებობს თუ არა თამაში, რომლის ჩამოტვირთვების რაოდენობა 2500-ზე მეტია.
let hasOver2500Downloads = downloads.some(dl => dl > 2500)

// 9. every()-ით შეამოწმეთ, ყველა თამაშის რეიტინგი 7-ზე მეტია თუ არა.
let allGameRatingsOver7 = gameRatings.every(rating => rating > 7)

// 10. every()-ით შეამოწმეთ, ყველა თამაშის ჩამოტვირთვების რაოდენობა 500-ზე მეტია თუ არა.
let allDownloadsOver500 = downloads.every(dl => dl > 500)

console.log(increasedGameRatings)
console.log(highRatingGames)
console.log(freeGames)
console.log(highDownloadGames)
console.log(firstOver9RatingGame)
console.log(firstFreeGameIndex)
console.log(hasOver2500Downloads)
console.log(allGameRatingsOver7)
console.log(allDownloadsOver500)