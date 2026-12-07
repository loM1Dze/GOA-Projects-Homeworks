let products = [
    "Laptop",
    "Phone",
    "Tablet",
    "Headphones",
    "Keyboard",
    "Mouse",
    "Monitor",
    "Camera"
]

const longerThanSix = products.find(product => product.length > 6)
console.log(longerThanSix)

const startsWithH = products.some(product => product.startsWith("H"))
console.log(startsWithH)

const allAtLeastFive = products.every(product => product.length > 5)
console.log(allAtLeastFive)





let scores = [
    45, 82, 67, 95, 38,
    100, 73, 55, 88, 29,
    91, 64, 77
]

scores.forEach(score => console.log(score))

const plusFiveScores = scores.map(score => score + 5)
console.log(plusFiveScores)

const aboveSeventyScores = scores.filter(score => score > 70)
console.log(aboveSeventyScores)

const firstBelowFiftyIndex = scores.findIndex(score => score < 50)
console.log(firstBelowFiftyIndex)

const firstAboveNinety = scores.find(score => score > 90)
console.log(firstAboveNinety)

const hasHundred = scores.some(score => score === 100)
console.log(hasHundred)

const allAboveTwenty = scores.every(score => score > 20)
console.log(allAboveTwenty)