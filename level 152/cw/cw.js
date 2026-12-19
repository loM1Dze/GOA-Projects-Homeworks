let products = [
    { name: "Laptop", price: 2500, category: "Electronics", brand: "Lenovo" },
    { name: "Shoes", price: 180, category: "Clothing", brand: "Nike" },
    { name: "Phone", price: 1200, category: "Electronics", brand: "Samsung" },
    { name: "T-shirt", price: 50, category: "Clothing", brand: "Adidas" },
    { name: "Watch", price: 350, category: "Accessories", brand: "Casio" }
]

for (let product of products) {
    console.log(product.name)
}

for (let product of products) {
    console.log(product.name, product.price, product.brand)
}

for (let product of products) {
    if (product.category === "Electronics") {
        console.log(product)
    }
}

let total = 0
for (let product of products) {
    total += product.price
}
console.log(total)

for (let product of products) {
    if (product.price > 200) {
        console.log(product)
    }
}

let clothingCount = 0
for (let product of products) {
    if (product.category === "Clothing") {
        clothingCount++
    }
}
console.log(clothingCount)