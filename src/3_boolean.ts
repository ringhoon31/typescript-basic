let isCompleted:boolean=false
let hasPermission:boolean=true


console.log(`완료 여부 ${isCompleted}`)
console.log(`권한 여부 ${hasPermission}`)


function checkAccess(userRole:string):boolean{
    return userRole==='admin'
}

let role:string = 'admin'

console.log(`승인 여부 ${checkAccess(role)}`)


function isPositive(num:number):boolean{
return num > 0
}
let num:number = 5

console.log(`양수인가요? ${isPositive(num)}`)