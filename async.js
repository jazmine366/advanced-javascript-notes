// // Topics:
// // Timeouts & Intervals, Callbacks, Promise, async await, Event loop

// //What ,Why  async JS
// //JS is a synchronous, blocking, single threaded language 
// //S: up to down 
// //B: browser blocked from continuing until A is finish then B
// //ST: 1 thread 1 task a time 

// //How Sync -> Async JS 
// //W web browsers coming into play~ 
// //WB define functiosn + APIs allowing us to register functions invoked async when some kind of event occurs
// //ex) Passage of Time, user interaction w mouse, arrival of data over network 
// //thus let code several task same time without stopping main thread

// //1) Timeouts & Intervals 
// //1. setTimeOut() : executes a particular block of code once after a specificed time has elapsed

// // snytax: setTimeout(function, duration, para1, para2, ...)
//     // duration in millisec : 1000 milliseconds = 1 second
//     // para... pass as function(para)

// function greet(name){
//     console.log(`Hello ${name}`)
// }
// setTimeout(greet, 2000, 'Jasmine')

// timeOutId = setTimeout(greet, 2000, 'Testing')
// clearTimeout(timeOutId) //2. clearTimeout(setTimeout ID)
// //used to cancel a setTimeout before elasped time pass & run

// //3.setInterval() : repeatedly run same code ag&ag at regular intervals
// //syntax: setInveral(function, dur, para1, para...)

// intervalId = setInterval(greet, 2000, 'Fiona')
// //need to STOP -> 4.clearInterval(setInterval ID)
// clearInterval(intervalId)//STOP immediately


// //repeat for 10s then stop interval 
// function greet1(name) {
//     console.log(`Hello ${name}`);
// }

// const intervalId = setInterval(greet1, 2000, "Grace");

// setTimeout(function() {
//     clearInterval(intervalId);
//     console.log("Stopped");
// }, 10000);//clear interval after 10s, and print Stopped

// //SNote: Recursive setTimeout choose> setInterval 
// // - setInterval = "Run every 100 ms, no matter what."
// //work time is included in the duration,

// // - Recursive setTimeout = "After I'm done, wait 100 ms, then run again."
// //work time is excluded, also delay can be += -= 

// //2) Callbacks
// //functions in JS are first class obj, basically mean they can be passed in other function para just like obj
// //a function can also be returned as value by other functions

// //Callback function = function passed as argu to another function
// //Higher Order function = function accepts a function as argu/return a function

// function greet(name){
//     console.log(`Hello ${name}`)
// }

// function higherOrderFn(callback){
//     const name = 'GHjazmine366'
//     callback(name)
// }
// higherOrderFn(greet)

// //why callbacks? (Synch cbacks vs Async cbacks)

// //Sync Cbacks 
// //is a cback executed immediately 
// //let num = [1,2,9,8] | num.sort, .map, .filter 
// //cback fn defines logic the highOfn needs to apply 

// //Async Cbacks 
// //is a Cback to resume exec after an async oper completed
// //used to delay exec of a fn until a event/time occur (data fetching)
// //ex) setTimeout - wait n secs
// //ex) event hanglers 'user click'

// //SNote: of Cbacks
// //Can be sync if they execute immediately 
// //Can be asyn if get exected after some time has passed 
// //(some event occured or some data has been fetched)

// //are the go to pattern for asyn 
// //callback hell: Too much request, too much data, gets too complicated for dev understand

// //3) Promise
// // 是一个代理对象，代表一个在创建时未必已知的值。
// //它允许你为异步操作最终的成功结果或失败原因关联相应的处理程序。
// // - yes/no for a value when created. 
// // - allow u to decide ahead of time task before promise return value is 

// //What in JS? 
// //an obj 
// //in 1 of 3 states
//     //pending: initial state neither fulfilled nore rejected
//     //fulfilled: oper completed succ
//     //rejected: oper failed

// //Why promise?
// //promise > way simpler the cBacks dealing with in async code
//     //helps us avoid cback hell

// //Conditions to make a promise
// //Promise, Promise value, [Ful/Rej promise], [Succ/Fail cback]
// //1. How to create a Promise?
// //const promise = new Promise()

// //2. How to fulfill or reject the Promise?
// //Promise() takes in arrow fn(resolve, reject), change status based on which parameter
// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         //Food Truck found, 
//         //Change status 'pending' -> 'fulfilled'
//         resolve(`Bringing tacos`)
//     }, 5000)
// })

// //3. How to execute cback fn based on Promise state(filfilled/rejected)?
// //promise.then(fullfill fn cback)
// //promise.catch(rej fn cback)
// const onFulfillment = (result) => {
//     console.log(result)
//     console.log('Set up the table to eat tacos')
// }

// //Promise Interview Summary 💼
// //What is a Promise in own words? 
// //A Promise is a JS obj that represents the future result of an asyn operation 

// //How Promises are used for async oper in JS
// //Some tasks take time finish, no gap time 
//     //Fetching data from API
//     //Reading a File
//     //Wait for a timer

// //Give an real world analogy scenario connect it back to JS
//     //Order food at a restaurant 
//         //1. You place an order
//         //2. (Promise) Waiter gives an order num
//         //3. While kitchecn cooks, you dont just stand there - You go sit down
//         //Later 1 of 2 things:
//             //Food is ready OR kitchen out of ingredients

// //The 3 Promise States
// //1.Pending (init state)
//     //Promise started but hasn't finished yet.
//     //const promise = new Promise(...);
// //2.Fulfilled 
//     //Operation finish successfully
//     //resolve()
// //3.Rejected
//     //Operation failed
//     //reject();

// //Talk about the fn that is passed into Promise constructor
// //Talk about the resolve & reject fn and how they change the Promise state from pending to fulfilled/rejected

//     //Promise constructor 
//         //Create a Promise
//         //const promise = new Promise(function(reolve, reject){});
//         //const promise = new Promise((resolve, reject) => {});
//             //new Promise() expects one function called imm when Promise created
//     //The fn w (2 para: resolve,reject) passed into new Promise
//     //->executor function, to perform the asyn work
//     //usually u can only call 1 
//     //new Promise((resolve, reject) => {
//         // resolve("success")
//         // reject("error")
//         // });

// //Talk about onFulfillment/onrejection cback fn -> run a Promise is fulfilled/rejected
// //onRejection - Runs only if the Promise is rejected.
// //onFulfillment - Runs only if the Promise is fulfilled.
// //Create Promise
// //        │
// //        ▼
// // Executor function runs immediately
// //        │
// //        ▼
// // Promise starts in Pending
// //        │
// //        ├──────────────┐
// //        ▼              ▼
// //  resolve()        reject()
// //        │              │
// //        ▼              ▼
// // Fulfilled        Rejected
// //        │              │
// //        ▼              ▼
// // .then()         .catch()
// // (onFulfillment) (onRejection)

// //Promise - Part 2 
// //.then can accpet 2 para, but above 1 para is rec
// //.then(onFulfillment, onRejection)

// //2. Chaining Promises
// //1 async step after another async step
// //connect milt .then() steps tgt, so each step runs after prev finsihes
// //promise
//     //.then(step1) //each then() return new Promise
//     //.then(step2)
//     //.catch(handleError);

// //3. Promise - Static Methods
// //(1) Promise.all()
// //used when have multiple Promises running at same time 
// //and waits until every P finishes

// //if 1 Promise fails, whole Promise.all() fails 
// //catch() receives first error
// Promise.all([promise1, promise2, promise3])
//     .then(values => {
//         console.log(values);
//     })
//     .catch(error => {
//         console.log(error);
//     })//Promise failure treated as an error 

// //(2) Promise.allSettled()
// //Promise.allSettled() waits for all input promises to complete
// //regardless of whether or not 1 of them is rejected

// //(3) Promise.race()
// //Whichever Promise finishes first wins
// //Depending that first finished ressult is succeed/fail, corresponding .then()/.catch() runs

// const promise1 = new Promise((resolve, reject) => {
//     setTimeout(resolve, 500, "one")
// })

// const promise2 = new Promise((resolve, reject) => {
//     setTimeout(reject, 100, "two")
// })

// Promise.race([promise1,promise2]).then((value) => {
//     console.log(value)
// })

// //4) async await keywords
// //enables asyn, promise-based behavior to be written in cleaner style,
// //avoids the need to explicityly configure promise chains

// //async keyword - declares async fn & must return promise
// async function greet(){return "Hello"}
// //brower console: Promise {<Promose Status>: "Hello"}
// async function greet(){
//     return Promise.resolve("Hello")
// }

// //Inside an async function, you're allowed to use await.
// // await keyword - pause execution till Promise resolved/rejected
// // promise.then((result) => {
// //     console.log(result);
// // });
// // same as: (more readable)
// // const result = await promise;
// // console.log(result);

// //await replaces the success part of .then():
// //for failure, await uses try/catch:
// //.then()  → await
// //.catch() → catch block

// //you can use multiple awaits, ike chaining .then(), just easier to read.
// // const user = await fetchUser();
// // const posts = await fetchPosts(user.id);
// // const comments = await fetchComments(posts[0].id);

// //sequential vs concurrent vs parallel 
// //resolveHello setTimeout: 2s
// //resolveWorld setTimeout: 1s

// //1. Sequential 顺序的
// //One finishes, then the next starts
// //do A, then do B
// //const hello = await resolveHello() #2s 
// //const world = await resolveWorld() #1s
// //Total = 3s

// //2. Concurrent 并发的
// //Both task start, then wait for both done
// //start A | start B , then wait for results
// //const hello = resolveHello() #start
// //const world = resolveWorld() #start
// //console.log(await hello)
// //console.log(await world)
// //H: 2s, W: 1s, Total = 2s #longest time = Total time

// //3. Parallel 平行线
// //Both task run at same time and are handled tgt
// //usually w Promise.all()
// //run A and B tgt, finish when both are done
// //await Promise.all([resolveHello(), resolveWorld()])
// //H: 2s, W: 1s, Total = 2s 

// // Sequential = one by one
// // Concurrent = overlapping
// // Parallel = literally same time, needs multiple workers/threads

// //5) Event Loop 
// //2 main task:
//     //check if call stack is empty, if yes, push item from micro task queue
//     //check if call stack is empty, if yes, push item from callback(task) queue
// //Mirco task queue priority > Task Queue
// //Call Stack runs all fn before to console
// //web api and memory can't directly add into call stack bc JS is single thread might be executing sm in the moment(over write)
//     //Web api: Features JS dont have (fetch data, setTimeout)
//     //Memory: holds promise info 
//         //cback function -> micro task queue (Promise.then())
//         //setTimeout -> callback(Task) queue




