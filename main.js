// // Topics: 
// // Closures, Currying, this keyword, Prototype, Prototype inheritance, Class, Iterables & Iterators, Generators

// // 1) Lexical scoping: 
// // JS decides where a variable can be used based on where the code is written.
// // nested: have access to varibales in and out of the function
// // Lookup order: inner scope -> outer scope -> global scope

// function outer(){
//     let counter = 0
//     function inner(){//just declare not running
//         counter++
//         console.log(counter)
//     }
//     inner()//call to run 
// }

// outer()//creates outter & inner function & runs inner
// outer()//every new invo, temp memo establish, new counter variable initialized

// // 2) Closures:
// // when a func is return by another function
// // we are effectively returning func def + scope chain
// // This allows func def have asso persistent memory between executions 

// function outer(){
//     let counter = 0
//     function inner(){
//         counter++
//         console.log(counter)
//     }
//     return inner()//assign result of invoking a function to variable for perminent memo 
// }
// const fn = outer()//scope ln 23 - 27 + func def
// fn()
// fn()

// // 3) Function Currying:
// // Changes a function that normally takes mul arguments at once into 
// // a chain of functions that each take 1 argu at a time
// // function f(a,b,c) -> f(a)(b)(c)

// function sum(a,b,c){
//     return a+b+c
// }

// // sum(2,3,5) ----> curriedSum(2)(3)(5)
// // currying changes it so u call 1 arg a at a time
// function curry(fn) {
//     return function(a){             //first call gets a
//         return function(b){         //sec...b
//             return function(c){
//                 return fn(a,b,c)    //now has 3 values
//             }
//         }
//     }
// }
// const curriedSum = curry(sum)
// console.log(curriedSum(2)(3)(5)) 

// // 3 parathesis into 3 separate function calls
// const add2 = curriedSum(2)  //a=2, then add2 waits for b
// const add3 = add2(3)
// const add5 = add3(5)
// console.log(add5)
// // function(2) → function(3) → function(5) → sum(2,3,5)
// // each function remembers pervious value bc closure

// // 4)this
// // Implicit binding 
// // Explicit binding 
// // New binding 
// // Default binding

// // - Implicit binding rule: call func using obj, this = obj (person)
// // this tells u what its refering to 
// const person = {//properties
//     name: 'Jasmine',
//     sayMyName: function(){
//         console.log(`My name is ${this.name}`)
//         //use backticks ` to ${``}insert values into string
//     },
// }
// person.sayMyName()//invokes function w dot notation, the obj left of "." is this 

// // - Explicit binding rule: manually tell JS what this should be 
// // when function and property seperated use call function to specify content
// function sayMyName(){
//     console.log(`My name is ${this.name}`)
// }
// sayMyName.call(person) //this = person

// // - New binding rule: use new kyword
// // JS creates a new empty obj, this point -> new obj 
// function Person(name){
//     //this = {}
//     this.name = name 
// }
// const P1 = new Person('Bread')
// const P2 = new Person('Donut')

// console.log(P1.name, P2.name)

// // - Default binding: doesnt match other 3 binding: dot notation, call, new 
// // a function is called by itself
// // finds global varaible / return undefined var

// globalThis.name = 'Paris' //put name directly on global obj 
// // globalThis = { creates a global obj property
// //     name: "Paris"
// // }
// sayMyName()

// // 5) Prototypes 
// // a shared storage space for methods
// function Person(fName, lName){
//     this.firstName = fName
//     this.lastName = lName
// }

// const person1 = new Person('Jasmine', 'Mo')
// const person2 = new Person('Sharon', 'Wong')

// Person.prototype.getFullName = function(){
//     return this.firstName + " " + this.lastName //"" or ''
// }
// console.log(person1.getFullName())
// console.log(person2.getFullName())
// // Person.prototype.getFullName means every obj created w new Person can use the method
// // Put method on constructors's prototype
// // Constructor: function used w new kyword

// // 6) Prototypal Inheritance
// // inherite thro the prototype chain 
// function SuperHero(fName, lName){
//     Person.call(this, fName, lName)
//     this.isSuperHero = true
// }
// // chains prototype of Person to SuperHero if Superhero is using a property/function that is not found in it's own prototype
// // makes new empty obj whose prototype poinst to Person.prototype
// SuperHero.prototype = Object.create(Person.prototype) 

// SuperHero.prototype.constructor = SuperHero 
// // batman → SuperHero.prototype → Person.prototype 

// SuperHero.prototype.fightCrime = function(){
//     console.log('Fighting Crime')
// }
// const batman = new SuperHero('Shin', 'Chan')
// console.log(batman.getFullName())

// //7)Class
// //class makes syntax better but isnt the key for inheritance in JS(prototype)
// //a cleaner way conscructor functions + prototypes
// class Person {//put ?? into constructor
//     constructor(fName, lName){
//         this.firstName = fName
//         this.lastName = lName
//     }
//     sayMyName(){//put prototype functions&properties under class 
//         return this.firstName + " " + this.lastName
//     }
// }
// //create class instances
// const classP1 = new Person('Fanny', 'Zhen')
// console.log(classP1.sayMyName())

// //class inheritance: 2kyword(extends, super())
// class SuperHero extends Person {
//     constructor(fName, lName){
//         super(fName,lName)//calls person class constructor
//         this.isSuperHero = true
//     }
//     fightCrime(){
//         console.log('Fighting crime')
//     }
// }
// const batman = new SuperHero('Kalmon', 'Eng')
// console.log(batman.sayMyName())
// // class makes syntax better, but JS still uses prototypes underneath

// //8) Iterables and iterators
// //Iterable is anything you can loop (iterate) over 
// //Iterator is the obj that keeps track where u are while looping 
// //iterable (collection): playlist of songs | iterator: play button

// //1. Ask JS for an iterator
// // const iterator = arr[Symbol.iterator()]

// //move throu it manually
// // console.log(iterator.next())
// //output: {value: 10, done: false} 
// //next() return obj until done:true no more items

// // I write:
// for(const num of arr){
//     console.log(num)
// }

// //JS behind the scene for...of uses an iterator
// const iterator = arr[Symbol.iterator]//(A)must have for iterator 

// let result = iterator.next()//(B)next() method
// while(!result.done){
//     console.log(result.value)
//     result = iterator.next()
// }//(C) return2 prop: value + done

// const obj = {//returns an obj w .next(), keeps returning value done till none
//     [Symbol.iterator]: function(){//this obj knows how to be looped over
//         let step = 0
//         const iterator = {//make iterator
//             next: function(){
//                 step++
//                 if(step === 1){
//                     return {value: 'Hello', done: false}
//                 }else if(step === 2 ){
//                     return {value: 'World', done: false}
//                 }
//                 return {value: undefined, done: true}
//             },
//         }
//         return iterator 
//     },
// }
// for(const word of obj){
//     console.log(word)
// }

// // 9) Generators
// function normalFunction(){
//     console.log('Hello')
//     console.log('World')
// }//runs code top to bottom, stop if finish/error/return 

// function* generatorFunction(){
//     yield 'Hello'
//     yield 'World'
// }//can pause exec midway & can cont from stop place
// //pause itself by yield kyword

// const generatorObject = generatorFunction()
// //returns generator obj, ALSO an iterator MUCH EASIER then implem one from scratch
// for(const n of generatorObject){
//     console.log(n)
// }
// //generatorObject.next() line234, returns value: 'Hello', done: false
// //pauses
// //generatorObject.next() line235 'World' true

// function* generatorFunctionVisual(){
//     console.log("Start")
//     yield "Hello"

//     console.log("Middle")
//     yield "World"

//     console.log("End")
// }
// const generatorObjectVisual = generatorFunctionVisual()

// console.log(generatorObjectVisual.next())
// console.log("Paused after Hello")

// console.log(generatorObjectVisual.next())//generator: .next try to reach yielf 
// console.log("Paused after World")

// console.log(generatorObjectVisual.next())
// // The point of pause: it lets you get one value at a time instead of all at once.