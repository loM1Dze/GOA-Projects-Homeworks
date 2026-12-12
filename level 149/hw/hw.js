//1
const user = {
  firstName: "Goga",
  lastName: "Chalauri",
  age: 21,
  city: "Tbilisi",
  "user name": "goga123",
  email: "goga@gmail.com",
  "is active": true
}

// 1. ყველა მარტივი Key-ის მნიშვნელობა გამოიტანეთ Dot Notation-ით.
console.log(user.firstName)
console.log(user.lastName)
console.log(user.age)
console.log(user.city)
console.log(user.email)

// 2. ყველა რთული Key-ის მნიშვნელობა გამოიტანეთ Bracket Notation-ით.
console.log(user["user name"])
console.log(user["is active"])

// 3. იგივე ობიექტიდან გამოიტანეთ ასაკი და ქალაქი Bracket Notation-ის გამოყენებით.
console.log(user["age"])
console.log(user["city"])



//2
const school = {
  name: "161-ე საჯარო სკოლა",
  address: "იოსებიძის ქ. 50",
  "school name": "161-ე საჯარო სკოლა",
  "school address": "იოსებიძის ქ. 50",
  students: 1200,
  "students count": 1200,
  "is private": false,
  "contact number": "+995 32 237 16 16"
}

// 1. გამოიტანეთ სკოლის სახელი.
console.log(school.name)
console.log(school["school name"])

// 2. გამოიტანეთ სკოლის მისამართი.
console.log(school.address)
console.log(school["school address"])

// 3. გამოიტანეთ მოსწავლეების რაოდენობა.
console.log(school.students)
console.log(school["students count"])

// 4. გამოიტანეთ არის თუ არა სკოლა კერძო.
console.log(school["is private"])

// 5. გამოიტანეთ საკონტაქტო ნომერი.
console.log(school["contact number"])




//3
const computer = {
  brand: "ASUS",
  model: "ROG Strix G16",
  "processor name": "Intel Core i7-13650HX",
  "RAM capacity": "16GB",
  "storage size": "1TB SSD",
  price: 4200,
  "is gaming": true,
  "screen size": "16 inch",
  color: "Black"
}

// 1. გამოიტანეთ კომპიუტერის ბრენდი და მოდელი.
console.log(computer.brand)
console.log(computer.model)

// 2. გამოიტანეთ პროცესორის სახელი.
console.log(computer["processor name"])

// 3. გამოიტანეთ RAM-ის მოცულობა.
console.log(computer["RAM capacity"])

// 4. გამოიტანეთ მეხსიერების მოცულობა.
console.log(computer["storage size"])

// 5. გამოიტანეთ კომპიუტერის ფასი.
console.log(computer.price)

// 6. გამოიტანეთ არის თუ არა Gaming კომპიუტერი.
console.log(computer["is gaming"])

// 7. ყველა მნიშვნელობა გამოიტანეთ შესაბამისი Notation-ის გამოყენებით.
console.log(computer.brand)
console.log(computer.model)
console.log(computer["processor name"])
console.log(computer["RAM capacity"])
console.log(computer["storage size"])
console.log(computer.price)
console.log(computer["is gaming"])
console.log(computer["screen size"])
console.log(computer.color)




//4
const profile = {
  fullName: "Goga Chalauri",
  age: 21,
  city: "Tbilisi",
  friendsCount: 350,
  followersCount: 1200,
  isOnline: true,
  "profile name": "goga_ch",
  "profile picture": "avatar.jpg",
  "account type": "Personal",
  "is verified": true,
  "last active": "5 minutes ago",
  "total posts": 48,
  "email address": "goga@gmail.com"
}

// მარტივი Key-ების გამოტანა Dot Notation-ით
console.log(profile.fullName)
console.log(profile.age)
console.log(profile.city)
console.log(profile.friendsCount)
console.log(profile.followersCount)
console.log(profile.isOnline)

// რთული Key-ების გამოტანა Bracket Notation-ით
console.log(profile["profile name"])
console.log(profile["profile picture"])
console.log(profile["account type"])
console.log(profile["is verified"])
console.log(profile["last active"])
console.log(profile["total posts"])
console.log(profile["email address"])



//5
// 1. შექმენით ობიექტი ყველა მოცემული Key-ით.
const product = {
  id: 101,
  name: "Gaming Mouse",
  category: "Electronics",
  price: 150,
  color: "Black",
  "product name": "Gaming Mouse Pro",
  "product category": "Computer Accessories",
  "old price": 200,
  "new price": 150,
  "discount percent": 25,
  "in stock": true,
  "product code": "GM-2026-BLK"
}

// 2. გამოიტანეთ ყველა მარტივი Key-ის მნიშვნელობა Dot Notation-ით.
console.log(product.id)
console.log(product.name)
console.log(product.category)
console.log(product.price)
console.log(product.color)

// 3. გამოიტანეთ ყველა რთული Key-ის მნიშვნელობა Bracket Notation-ით.
console.log(product["product name"])
console.log(product["product category"])
console.log(product["old price"])
console.log(product["new price"])
console.log(product["discount percent"])
console.log(product["in stock"])
console.log(product["product code"])

// 4. ცალკე გამოიტანეთ პროდუქტის ძველი და ახალი ფასი.
console.log(product["old price"])
console.log(product["new price"])



//6
const car = {
  brand: "BMW",
  model: "M5",
  year: 2024,
  price: 115000,
  color: "Black",
  mileage: 5000,
  isNew: false,
  "engine capacity": 4.4,
  "fuel type": "Petrol",
  "is automatic": true,
  "horse power": 617,
  "body type": "Sedan",
  "drive type": "AWD",
  "has warranty": true,
  "owner name": "Goga"
}

// 1. გამოიტანეთ ავტომობილის ბრენდი, მოდელი და გამოშვების წელი.
console.log(car.brand)
console.log(car.model)
console.log(car.year)

// 2. გამოიტანეთ ძრავის მოცულობა.
console.log(car["engine capacity"])

// 3. გამოიტანეთ საწვავის ტიპი.
console.log(car["fuel type"])

// 4. გამოიტანეთ ავტომობილის ფასი.
console.log(car.price)

// 5. გამოიტანეთ არის თუ არა ავტომობილი ავტომატური გადაცემათა კოლოფით.
console.log(car["is automatic"])

// 6. გამოიტანეთ მანქანის ფერი.
console.log(car.color)

// 7. გამოიტანეთ ყველა დარჩენილი მონაცემიც.
console.log(car.mileage)
console.log(car.isNew)
console.log(car["horse power"])
console.log(car["body type"])
console.log(car["drive type"])
console.log(car["has warranty"])
console.log(car["owner name"])