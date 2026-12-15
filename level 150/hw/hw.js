//1
const phone = {
    brand: "Apple",
    model: "iPhone 15 Plus",
    battery: 50,
    volume: 30,

    // 1. showInfo() — გამოიტანოს ტელეფონის ბრენდი და მოდელი.
    showInfo() {
        console.log(phone.brand, phone.model)
    },

    // 2. charge(amount) — ელემენტს დაუმატოს მიღებული პროცენტი.
    charge(amount) {
        phone.battery += amount
    },

    // 3. useBattery(amount) — ელემენტს გამოაკლოს მიღებული პროცენტი.
    useBattery(amount) {
        phone.battery -= amount
    },

    // 4. changeVolume(amount) — შეცვალოს ხმის დონე მიღებული მნიშვნელობით.
    changeVolume(amount) {
        phone.volume = amount
    }
}

phone.showInfo()
phone.charge(20)
phone.useBattery(10)
phone.changeVolume(80)

console.log(phone)




//2
const account = {
    owner: "Goga",
    balance: 1000,
    bankName: "Bank of Georgia",

    // 1. showBalance() — გამოიტანოს ანგარიშზე არსებული თანხა.
    showBalance() {
        console.log(account.balance)
    },

    // 2. deposit(amount) — ანგარიშზე დაამატოს თანხა.
    deposit(amount) {
        account.balance += amount
    },

    // 3. withdraw(amount) — ანგარიშიდან გამოაკლოს თანხა.
    withdraw(amount) {
        account.balance -= amount
    },

    // 4. showOwner() — გამოიტანოს ანგარიშის მფლობელის სახელი.
    showOwner() {
        console.log(account.owner)
    }
}

account.showOwner()
account.showBalance()

account.deposit(500)
account.showBalance()

account.deposit(250)
account.showBalance()

account.withdraw(300)
account.showBalance()

account.withdraw(150)
account.showBalance()





//3
const character = {
    name: "Abyss",
    health: 100,
    level: 10,
    experience: 250,

    // 1. introduce() — გამოიტანოს პერსონაჟის სახელი და დონე.
    introduce() {
        console.log(character.name, character.level)
    },

    // 2. takeDamage(amount) — ჯანმრთელობას გამოაკლოს მიღებული მნიშვნელობა.
    takeDamage(amount) {
        character.health -= amount
    },

    // 3. heal(amount) — ჯანმრთელობას დაუმატოს მიღებული მნიშვნელობა.
    heal(amount) {
        character.health += amount
    },

    // 4. gainExperience(amount) — გამოცდილებას დაუმატოს მიღებული მნიშვნელობა.
    gainExperience(amount) {
        character.experience += amount
    },

    // 5. showStats() — გამოიტანოს პერსონაჟის ყველა მონაცემი.
    showStats() {
        console.log(character.name, character.health, character.level, character.experience)
    }
}

character.introduce()
character.takeDamage(35)
character.heal(15)
character.gainExperience(120)
character.showStats()





//4
const product = {
    name: "IEM",
    price: 120,
    quantity: 15,
    category: "Peripherals",

    // 1. showProduct() — გამოიტანოს პროდუქტის სრული ინფორმაცია.
    showProduct() {
        console.log(product.name, product.price, product.quantity, product.category)
    },

    // 2. increasePrice(amount) — გაზარდოს პროდუქტის ფასი.
    increasePrice(amount) {
        product.price += amount
    },

    // 3. decreasePrice(amount) — შეამციროს პროდუქტის ფასი.
    decreasePrice(amount) {
        product.price -= amount
    },

    // 4. addStock(amount) — გაზარდოს პროდუქტის რაოდენობა.
    addStock(amount) {
        product.quantity += amount
    },

    // 5. sell(amount) — გაყიდოს მითითებული რაოდენობა და შეამციროს მარაგი.
    sell(amount) {
        product.quantity -= amount
    }
}

product.showProduct()
product.increasePrice(30)
product.decreasePrice(10)
product.addStock(5)
product.sell(4)
product.showProduct()




//5
const car = {
    brand: "BMW",
    model: "M5",
    color: "Black",
    fuel: 40,
    kilometers: 12000,

    // 2. showInfo() — გამოიტანოს ავტომობილის ინფორმაცია.
    showInfo() {
        console.log(car.brand, car.model, car.color, car.fuel, car.kilometers)
    },

    // 3. drive(distance) — ავტომობილის გარბენს დაუმატოს გავლილი მანძილი.
    drive(distance) {
        car.kilometers += distance
    },

    // 4. refuel(amount) — საწვავის რაოდენობას დაუმატოს მიღებული მნიშვნელობა.
    refuel(amount) {
        car.fuel += amount
    },

    // 5. showFuel() — გამოიტანოს საწვავის რაოდენობა.
    showFuel() {
        console.log(car.fuel)
    },

    // 6. paint(newColor) — შეცვალოს ავტომობილის ფერი.
    paint(newColor) {
        car.color = newColor
    }
}

car.showInfo()
car.drive(150)
car.refuel(25)
car.showFuel()
car.paint("White")
car.showInfo()





//6
let student = {
    name: "Goga",
    age: 16,
    address: {
        city: "Tbilisi",
        street: "Rustaveli",
        number: 15
    },
    grades: {
        math: 95,
        english: 88,
        history: 76
    }
}

// 1. გამოიტანეთ მოსწავლის ქალაქი.
console.log(student.address.city)

// 2. გამოიტანეთ მათემატიკის ქულა.
console.log(student.grades.math)

// 3. შეცვალეთ მოსწავლის ქალაქი.
student.address.city = "Batumi"

// 4. შეცვალეთ ინგლისურის ქულა.
student.grades.english = 95

// 5. დაამატეთ grades ობიექტში ახალი საგანი physics.
student.grades.physics = 90

// 6. წაშალეთ address ობიექტიდან street.
delete student.address.street

// 7. დაამატეთ address ობიექტში ახალი Property country.
student.address.country = "Georgia"




//7
let computer = {
    brand: "Asus",
    model: "ROG",
    specifications: {
        processor: "Intel i7",
        ram: 16,
        storage: 512
    },
    accessories: {
        keyboard: "RGB",
        mouse: "Logitech",
        headphones: "Sony"
    }
}

// 1. გამოიტანეთ კომპიუტერის პროცესორი.
console.log(computer.specifications.processor)

// 2. გამოიტანეთ მაუსის სახელი.
console.log(computer.accessories.mouse)

// 3. შეცვალეთ პროცესორი.
computer.specifications.processor = "Ryzen 7 7800X3D"

// 4. შეცვალეთ RAM-ის მოცულობა.
computer.specifications.ram = 32

// 5. დაამატეთ specifications ობიექტში gpu.
computer.specifications.gpu = "RTX 4070"

// 6. წაშალეთ accessories ობიექტიდან headphones.
delete computer.accessories.headphones

// 7. დაამატეთ ახალი აქსესუარი monitor.
computer.accessories.monitor = "27-inch OLED"





//8
let store = {
    name: "Tech Store",
    location: {
        city: "Batumi",
        country: "Georgia"
    },
    product: {
        name: "Laptop",
        price: 1500,
        details: {
            color: "Black",
            weight: 2,
            warranty: 2
        }
    }
}

// 1. გამოიტანეთ მაღაზიის ქალაქი.
console.log(store.location.city)

// 2. გამოიტანეთ პროდუქტის ფასი.
console.log(store.product.price)

// 3. გამოიტანეთ პროდუქტის ფერი.
console.log(store.product.details.color)

// 4. შეცვალეთ პროდუქტის სახელი.
store.product.name = "Gaming Laptop"

// 5. შეცვალეთ პროდუქტის გარანტიის ვადა.
store.product.details.warranty = 3

// 6. დაამატეთ details ობიექტში ახალი Property brand.
store.product.details.brand = "Asus"

// 7. წაშალეთ location ობიექტიდან country.
delete store.location.country

// 8. დაამატეთ მაღაზიის მისამართის ობიექტში ახალი Property street.
store.location.street = "Chavchavadze"




//9
let car1 = {
    brand: "BMW",
    model: "M5",
    engine: {
        type: "V8",
        horsepower: 600,
        volume: 4.4
    },
    owner: {
        name: "Nika",
        age: 25,
        address: {
            city: "Tbilisi",
            street: "Chavchavadze"
        }
    }
}

// 1. გამოიტანეთ ძრავის ტიპი.
console.log(car1.engine.type)

// 2. გამოიტანეთ მფლობელის სახელი.
console.log(car1.owner.name)

// 3. გამოიტანეთ მფლობელის ქალაქი.
console.log(car1.owner.address.city)

// 4. შეცვალეთ ძრავის ცხენის ძალა.
car1.engine.horsepower = 650

// 5. შეცვალეთ მფლობელის ასაკი.
car1.owner.age = 26

// 6. დაამატეთ engine ობიექტში ახალი Property fuelType.
car1.engine.fuelType = "Petrol"

// 7. წაშალეთ მფლობელის მისამართიდან street.
delete car1.owner.address.street

// 8. დაამატეთ მფლობელის მისამართში country.
car1.owner.address.country = "Georgia"




//10
let game = {
    title: "Adventure Game",
    player: {
        name: "Alex",
        stats: {
            health: 100,
            level: 5,
            experience: 250
        },
        inventory: {
            weapon: "Sword",
            armor: "Shield",
            coins: 500
        }
    },
    settings: {
        sound: true,
        difficulty: "Hard"
    }
}

// 1. გამოიტანეთ მოთამაშის სახელი.
console.log(game.player.name)

// 2. გამოიტანეთ მოთამაშის ჯანმრთელობა.
console.log(game.player.stats.health)

// 3. გამოიტანეთ მოთამაშის იარაღი.
console.log(game.player.inventory.weapon)

// 4. გამოიტანეთ თამაშის სირთულე.
console.log(game.settings.difficulty)

// 5. შეცვალეთ მოთამაშის სახელი.
game.player.name = "Abyss"

// 6. შეცვალეთ მოთამაშის გამოცდილება.
game.player.stats.experience = 400

// 7. შეცვალეთ მოთამაშის იარაღი.
game.player.inventory.weapon = "Bow"

// 8. დაამატეთ inventory ობიექტში potion.
game.player.inventory.potion = 3

// 9. წაშალეთ settings ობიექტიდან sound.
delete game.settings.sound

// 10. დაამატეთ stats ობიექტში ახალი Property energy.
game.player.stats.energy = 80

// 11. დაამატეთ settings ობიექტში ახალი Property language.
game.settings.language = "Georgian"

// 12. შეცვალეთ მოთამაშის მონეტების რაოდენობა.
game.player.inventory.coins = 750