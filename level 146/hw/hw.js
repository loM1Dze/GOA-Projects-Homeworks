/*
1)let numbers = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]


1. filter-ით შექმენი ახალი მასივი, რომელშიც მხოლოდ 30-ზე მეტი რიცხვები იქნება.
2. map-ით ყველა რიცხვი გაამრავლე 3-ზე.
3. forEach-ით დაბეჭდე ყველა რიცხვი და მიუწერე "Even" ან "Odd".
4. findIndex-ით იპოვე რიცხვის 67 ინდექსი.
*/

let numbers = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]

let greaterThan30 = numbers.filter(num => num > 30)

let multipliedBy3 = numbers.map(num => num * 3)

numbers.forEach(num => {
    let type = num % 2 === 0 ? 'Even' : 'Odd'
    console.log(`${num} - ${type}`)
})

let indexOf67 = numbers.findIndex(num => num === 67)



/*
2)let prices = [120, 450, 80, 900, 250, 1500, 60, 700]


1. filter-ით მიიღე მხოლოდ ის ფასები, რომლებიც 200-ზე მეტია.
2. map-ით თითოეულ ფასს დაუმატე 50.
3. forEach-ით დაბეჭდე ყველა ფასი და მიუწერე "Expensive", თუ ფასი 500-ზე მეტია, სხვა შემთხვევაში "Cheap".
4. findIndex-ით იპოვე 900-ის ინდექსი.
*/

let prices = [120, 450, 80, 900, 250, 1500, 60, 700]

let above200 = prices.filter(price => price > 200)

let plus50 = prices.map(price => price + 50)

prices.forEach(price => {
    let label = price > 500 ? 'Expensive' : 'Cheap'
    console.log(`${price} - ${label}`)
})

let indexOf900 = prices.findIndex(price => price === 900)



/*
3)let scores = [45, 90, 67, 32, 100, 78, 55, 88, 20]


1. filter-ით შექმენი ახალი მასივი, რომელშიც იქნება მხოლოდ 60-ზე მეტი ქულები.
2. map-ით ყველა ქულას დაუმატე 10.
3. forEach-ით დაბეჭდე თითოეული ქულა და მიუწერე "Passed" ან "Failed" (50 არის გამსვლელი ქულა).
4. findIndex-ით იპოვე პირველი ქულის ინდექსი, რომელიც 100-ის ტოლია.
*/

let scores = [45, 90, 67, 32, 100, 78, 55, 88, 20]

let above60 = scores.filter(score => score > 60)

let plus10 = scores.map(score => score + 10)

scores.forEach(score => {
    let status = score >= 50 ? 'Passed' : 'Failed'
    console.log(`${score} - ${status}`)
})

let indexOf100 = scores.findIndex(score => score === 100)



/*
4)let numbers = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]


1. filter-ით მიიღე მხოლოდ ის რიცხვები, რომლებიც 5-ზე უნაშთოდ იყოფა.
2. map-ით მიღებული რიცხვები აიყვანე კვადრატში.
3. forEach-ით დაბეჭდე ყველა საწყისი რიცხვის სამმაგი მნიშვნელობა.
4. findIndex-ით იპოვე პირველი რიცხვის ინდექსი, რომელიც 20-ზე მეტია.
*/


let numbers1 = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]

let divisibleBy5 = numbers1.filter(num => num % 5 === 0)

let squared = divisibleBy5.map(num => num ** 2)

numbers1.forEach(num => {
    console.log(num * 3)
})

let firstAbove20Index = numbers1.findIndex(num => num > 20)



/*
5)let names = [
  "Giorgi",
  "Ana",
  "Nika",
  "Alexander",
  "Mariam",
  "Luka",
  "Gabrieli"
]


1. filter-ით მიიღე მხოლოდ ის სახელები, რომელთა სიგრძეც 5-ზე მეტია.
2. map-ით ყველა სახელი გადაიყვანე დიდ ასოებში.
3. forEach-ით დაბეჭდე თითოეული სახელი და მისი სიმბოლოების რაოდენობა.
4. findIndex-ით იპოვე "Mariam"-ის ინდექსი.
*/


let names = [
    'Giorgi',
    'Ana',
    'Nika',
    'Alexander',
    'Mariam',
    'Luka',
    'Gabrieli'
]

let longNames = names.filter(name => name.length > 5)

let upperNames = names.map(name => name.toUpperCase())

names.forEach(name => {
    console.log(`${name} - ${name.length}`)
})

let mariamIndex = names.findIndex(name => name === 'Mariam')



/*
6)let numbers = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]


1. filter-ით დატოვე მხოლოდ ლუწი რიცხვები.
2. map-ით თითოეული რიცხვი გაამრავლე 2-ზე.
3. filter-ით მიღებული ახალი მასივიდან დატოვე მხოლოდ ის რიცხვები, რომლებიც 100-ზე მეტია.
4. forEach-ით დაბეჭდე საბოლოო მასივის ყველა ელემენტი.
5. findIndex-ით იპოვე საწყის მასივში პირველი რიცხვის ინდექსი, რომელიც 70-ზე მეტია.
*/


let numbers2 = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]

let evenNumbers = numbers2.filter(num => num % 2 === 0)

let doubledNumbers = evenNumbers.map(num => num * 2)

let above100 = doubledNumbers.filter(num => num > 100)

above100.forEach(num => {
    console.log(num)
})

let firstAbove70Index = numbers2.findIndex(num => num > 70)



/*
7)let numbers = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]


1. filter-ით მიიღე მხოლოდ ის რიცხვები, რომლებიც 3-ზე ან 5-ზე იყოფა.
2. მიღებული მასივის გამოყენებით map-ით თითოეული რიცხვი გაამრავლე 4-ზე.
3. მიღებული მასივიდან კიდევ ერთხელ filter-ით დატოვე მხოლოდ 100-ზე მეტი რიცხვები.
4. forEach-ით დაბეჭდე საბოლოო მასივის ყველა ელემენტი.
5. findIndex-ით იპოვე საწყის მასივში პირველი რიცხვის ინდექსი, რომელიც 100-ზე მეტია.
*/


let numbers3 = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]

let divisibleBy3Or5 = numbers3.filter(num => num % 3 === 0 || num % 5 === 0)

let multipliedBy4 = divisibleBy3Or5.map(num => num * 4)

let above100q = multipliedBy4.filter(num => num > 100)

above100q.forEach(num => {
    console.log(num)
})

let firstAbove100qIndex = numbers3.findIndex(num => num > 100)



/*
8)let names = [
  "Giorgi", "Ana", "Alexander", "Nika",
  "Mariam", "Luka", "Gabrieli", "Dato",
  "Sandro", "Elene"
]


1. filter-ით დატოვე მხოლოდ ის სახელები, რომელთა სიგრძეც 5-ზე მეტია.
2. map-ით ყველა სახელი გადაიყვანე დიდ ასოებში.
3. მიღებული მასივიდან filter-ით დატოვე მხოლოდ ის სახელები, რომლებიც ასო "A"-ზე იწყება.
4. forEach-ით დაბეჭდე თითოეული სახელი და მისი სიგრძე.
5. findIndex-ით საწყის მასივში იპოვე პირველი სახელი, რომლის სიგრძეც 4-ზე ნაკლებია.
*/


let names1 = [
    'Giorgi', 'Ana', 'Alexander', 'Nika',
    'Mariam', 'Luka', 'Gabrieli', 'Dato',
    'Sandro', 'Elene'
]

let longNames1 = names1.filter(name => name.length > 5)

let upperNames1 = longNames1.map(name => name.toUpperCase())

let startsWithA = upperNames1.filter(name => name.startsWith('A'))

startsWithA.forEach(name => {
    console.log(`${name} - ${name.length}`)
})

let shortNameIndex = names.findIndex(name => name.length < 4)



/*
9)let firstGroup = [12, 45, 67, 80, 23]
let secondGroup = [90, 34, 56, 100, 15]


1. ორივე მასივი გააერთიანე concat() მეთოდით.
2. filter-ით დატოვე მხოლოდ 40-ზე მეტი რიცხვები.
3. map-ით ყველა რიცხვი გაამრავლე 3-ზე.
4. მიღებული მასივიდან filter-ით დატოვე მხოლოდ ის რიცხვები, რომლებიც 150-ზე ნაკლებია.
5. forEach-ით დაბეჭდე საბოლოო მასივის ყველა ელემენტი.
6. findIndex-ით იპოვე გაერთიანებულ საწყის მასივში პირველი რიცხვის ინდექსი, რომელიც 50-ზე მეტია.
*/


let firstGroup = [12, 45, 67, 80, 23]
let secondGroup = [90, 34, 56, 100, 15]

let combined = firstGroup.concat(secondGroup)

let above40 = combined.filter(num => num > 40)

let multipliedBy3q = above40.map(num => num * 3)

let below150 = multipliedBy3q.filter(num => num < 150)

below150.forEach(num => {
    console.log(num)
})

let firstAbove50Index = combined.findIndex(num => num > 50)




/*
10)let numbers = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]


შეასრულე შემდეგი მოქმედებები ზუსტად მოცემული თანმიმდევრობით:
1. filter-ით დატოვე მხოლოდ ის რიცხვები, რომლებიც 2-ზე ან 3-ზე იყოფა.
2. map-ით თითოეული რიცხვი აიყვანე კვადრატში.
3. filter-ით დატოვე მხოლოდ ის რიცხვები, რომლებიც 1000-ზე მეტია.
4. map-ით თითოეულ რიცხვს გამოაკელი 500.
5. filter-ით დატოვე მხოლოდ ლუწი რიცხვები.
6. forEach-ით დაბეჭდე ყველა საბოლოო რიცხვი.
7.findIndex-ით საწყის მასივში იპოვე პირველი რიცხვის ინდექსი, რომელიც 100-ზე მეტია.
*/


let numbers4 = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]

let divisibleBy2Or3 = numbers4.filter(num => num % 2 === 0 || num % 3 === 0)

let squared1 = divisibleBy2Or3.map(num => num ** 2)

let above1000 = squared1.filter(num => num > 1000)

let minus500 = above1000.map(num => num - 500)

let evenFinal = minus500.filter(num => num % 2 === 0)

evenFinal.forEach(num => {
    console.log(num)
})

let firstAbove100Index = numbers4.findIndex(num => num > 100)



/*
11)et numbers = [12, 25, 8, 40, 15, 30]
reduce()-ის გამოყენებით გამოთვალე მასივში არსებული ყველა რიცხვის ჯამი.
*/

let numbers5 = [12, 25, 8, 40, 15, 30]
let sum = numbers5.reduce((acc, num) => acc + num)


/*
12)let numbers = [12, 7, 25, 40, 33, 18, 9, 50]

reduce()-ის გამოყენებით გამოთვალე მხოლოდ ლუწი რიცხვების ჯამი.
*/


let numbers6 = [12, 7, 25, 40, 33, 18, 9, 50]

let evenSum = numbers6.reduce((acc, num) => {
    if (num % 2 === 0) {
        return acc + num
    }
    return acc
})



/*
13)let names = ["Giorgi", "Ana", "Nika", "Mariam", "Luka"]

reduce()-ის გამოყენებით გამოთვალე ყველა სახელის სიმბოლოების რაოდენობის ჯამი.
*/


let names2 = ['Giorgi', 'Ana', 'Nika', 'Mariam', 'Luka']

let totalLength = names2.reduce((acc, name) => acc + name.length)



/*
14)let numbers = [15, -8, 23, -12, 40, -5, 30, -20]


reduce()-ით გამოთვალე:
- დადებითი რიცხვების ჯამი.
- უარყოფითი რიცხვების ჯამი.
*/


let numbers7 = [15, -8, 23, -12, 40, -5, 30, -20]

let positiveSum = numbers7.reduce((acc, num) => {
    if (num > 0) {
        return acc + num
    }
    return acc
})

let negativeSum = numbers7.reduce((acc, num) => {
    if (num < 0) {
        return acc + num
    }
    return acc
})




/*
15)let numbers = [12, 45, 8, 67, 90, 23, 56, 100, 34, 75]


reduce()-ის გამოყენებით გამოთვალე:
1. ყველა რიცხვის ჯამი.
2. მხოლოდ ლუწი რიცხვების ჯამი.
3. მხოლოდ კენტი რიცხვების ჯამი.
4. 50-ზე მეტი რიცხვების ჯამი.
5. ყველა რიცხვის საშუალო არითმეტიკული.
*/


let numbers8 = [12, 45, 8, 67, 90, 23, 56, 100, 34, 75]

let totalSum = numbers8.reduce((acc, num) => acc + num)

let evenSum1 = numbers8.reduce((acc, num) => {
    if (num % 2 === 0) {
        return acc + num
    }
    return acc
})

let oddSum = numbers8.reduce((acc, num) => {
    if (num % 2 !== 0) {
        return acc + num
    }
    return acc
})

let above50Sum = numbers8.reduce((acc, num) => {
    if (num > 50) {
        return acc + num
    }
    return acc
})

let average = numbers8.reduce((acc, num) => acc + num) / numbers8.length