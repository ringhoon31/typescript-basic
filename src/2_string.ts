let firstName: string = "John"
let lasName: string = "Doe"


let fullName: string = `${firstName} ${lasName}`

console.log(fullName);

function greet(name: string): string {
    return `Hello, ${name}`
}

let userName: string = "Alice"

console.log(greet(userName))


let message: string = "TypeScipt is fun!"
console.log(`메세지 길이: ${message.length}`)
console.log(`대문자로 바꾸기: ${message.toUpperCase()}`)