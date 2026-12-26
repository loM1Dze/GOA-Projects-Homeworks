let player = {
    username: "Goga",
    level: 15,
    points: 250,
    showInfo() {
        console.log(`Username: ${this.username}, Level: ${this.level}, Points: ${this.points}`)
    },
    levelUp() {
        this.level += 1
    },
    addPoints(amount) {
        this.points += amount
    }
}

player.showInfo()
player.levelUp()
player.addPoints(100)

console.log(player) 