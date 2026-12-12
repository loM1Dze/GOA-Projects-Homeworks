let user = {
  firstName: "Goga",
  lastName: "Chalauri",
  age: 20,
  city: "Tbilisi",
  email: "goga@gmail.com",
  balance: 1500,
  isVerified: false,

  "my name": "Goga Chalauri",
  "favorite game": "Minecraft",
  "home address": "Tbilisi, Georgia",
  "phone number": "555123456"
}

console.log(user.firstName)
console.log(user.lastName)
console.log(user["my name"])
console.log(user["favorite game"])
user.city = "Batumi"
user["home address"] = "Batumi, Georgia"
user.balance = 2500
user["phone number"] = "599987654"
user.country = "Georgia"
user["favorite movie"] = "Interstellar"
user["account type"] = "Premium"
user.isVerified = true
delete user.age
delete user["favorite game"]
delete user["phone number"]
user["my name"] = "Goga C."
console.log(user)




const student = {
  name: "Goga",
  age: 16,
  grade: 11,
  points: 95,

  introduce() {
    console.log(student.name, student.age)
  },

  showGrade() {
    console.log(student.grade)
  }
}

student.introduce()
student.showGrade()