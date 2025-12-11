//06-12-2025
// console.log(a);
// add(1,2)
// console.log(add(9,1));
// console.log(arrfn);
// var a = 23
// function add(a,b){
//     var ad = a + b;
//     return ad;
// }
// var arrfn = () => {
//     console.log("Hello JavaScript!!");
// }
// console.log(add(12,34));
// console.log(arrfn);
// console.log(a);



// 08-12-2025

// working of functions and Variable Environments
// var a = 2;
// console.log(a);
// b();
// c();
// function b () {
//     var a = 10;
//     console.log(a);
// }
// function c(){
//     var a = 20;
//     console.log(a);
// }


// shortest program is empy js file
// js engine creates an global object for this empty file also named "window" also refered as "this" keyword
// variables and function's written globally are present in this window object and we can access them with the help of "this" or "window" keyword.
// Variables present under any function is not come's or considered under window or GEC.
// Example Program:
// var d = "hello user";
// console.log(window.d);
// console.log(this.d);
// console.log(d);
// function e(){
//     var d = 12;
//     console.log(d);  
// }
// e()



// undifined vs not defined 
// if a variable is iniatilised and call before execution then it has defined value "Undifined".
// but when variable is not present in code and you call it then it will show error not defined.
//console.log(f); //output : undifined
//var f = 22;
//console.log(g); // output : error g is not defined.




// The Scope Chain, 🔥Scope & Lexical Environment
// Lexical Environment = variables scope + lexical environment of its parent 
// lets seee from following example 
// function h (){
//     var a = 23
//     i()
//     function i (){
//         console.log(a);   // prints a with help of lexical scope of its parent function i can access it.
//     }
// }
// h()
// console.log(a); // But Golbal Object or Parent Can not access it Because it is not Present in it or even in ints parent Lexical Scope. So it will throw an error "a is not defined."
// Above is the Example of Scope Chaining. Means How functions or variables access scope of its parent.


//  let & const in JS, Temporal Dead Zone
//  let and variables are hoisted but different from var.
// Temporal Dead Zone(TDZ) : Time since let variable is hoisted till it has assigned some value.

// Example Program for TDZ
// console.log(lt);
// console.log(vr);
// let lt = 23;
// var vr = "var variable"
// *********output************
// RefrenceError : Cannot access "lt" 


// Difference Between RefrenceError, TypeError and SyntaxError
// Refrence Error occurs when you provide wrong refrence to your variables like suppose you call variables like let ant and const before initilising it it will throw RefrenceError. The Example is shown Above.
// Syntax error 
// let a= 10;
// let a = "qww" // SyntaxError : Identifier 'a' has already been declared
// console.log(a);

// TypeError
// const j = 20;
// j = 23;       // TypeError : Assignment to constant Variable.
// console.log(j); 


// Block Scope And Shadowing in js
// var a = 10;
// let b = 20;
// const c = 30;
// {
    // var a = 1;
    // Here also Let and const are block scoped because Their values are accessable only in their perticular scope
    // Example let b and const c values are different in this scope and different in globle scope.
    // Thats why they are called Block scope.
//     let b = 2;
//     const c = 3;
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// console.log(a); // it will print 1 because of shadowing
// console.log(b); // it will print values defined outside Block eg in tis case b=20 
// console.log(c); // it will print values defined outside Block eg in this case c=30


// Closures : functions along with its Lexical scope bundle Together is called Closures.
// Example
function z(){
    var a = 100
    function x(){
        var b = 5
        function y(){
            console.log(b);
        }
        console.log(a);  
        y(); 
    }
    x()
}

z()


// Uses Of Closures in JavaScript:
// 1. Module Design Pattern
// 2. Currying
// 3. Functions Like Once
// 4. memoize
// 5. Maintaining State in async world
// 6. setTimeouts
// 7. Iterators
// 8. and many more.....


