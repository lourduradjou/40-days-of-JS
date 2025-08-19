console.log('lets learn about variables in js')

// variables in javascript

// we have let, const, var (not used nowadays)

// let and const are block scoped
// '=' -> assignment operator

let fruit = 'mango'
// allowed to replace
fruit = 'kiwi'

// not allowed
// let fruit = ''

// assigning variables to variables
let vegetable = 'carrots'
fruit = vegetable
console.log(fruit) // prints carrots now

// primitive and non-primitive

// primitive values are numbers, string,

// non-primitive values are objects, function

// pass by value & pass by reference

// primitive vaules are always "passed by value"
fruit = vegetable // here right side values gets into fruit variable

// non-primitive values are always "passed by reference"

// variables typography
// the name must have digits[0-9] or letters
// the name can have $ and _
// the first character must not be a digit
// no reserved keywords are used as variable name

let $ = 'dollar' // valid name
console.log($) // output: dollar

// let 2morrow; // not valid a name
// let react-play; // not valid a name (having hyphen)

// these two variables aren't same (js is case sensitive)
let myName = 'lourdu'
let MyName = 'lourdu'
let x, y, z // allowed

// variables name standards
// - Use camelCase

// - 'var': Function scoped - can be redeclared (not recommended)
// - 'let': Block scoped - can be reassigned*
// - 'const': Block scoped - **cannot** be reassigned

// not valid example or encouraged of "var"

var address = 'bangalore'
// even typing address variable without var is also considered as 'var'
var address = 'mangalore' // allowed with var, (error for 'let')

// about const
const age = 18

// const age = 19  -> wrong
// age = 20 -> will throw error
console.log(age)

// --------------------------------------------------------------------

/*
** Primitive data types: **
    - String - Text values ('hello')
    - Number - Numeric values (25, 3.14)
    - Boolean - True/False (true, false)
    - Undefined - A varaible declared but not assigned (let x;)
    - Null - Represents "nothing" (let y = null)
    - BigInt - Large numbers (BigInt(12345559595959595955995))
    - Symbol - Unique identifiers (Symbol('id'))


** Non - Primitive (References) Data types:**
    - Object - Collection of key-value pairs
    - Array - Ordered list of values
    - Function - Code that can be executed
*/

let student = {
	name: 'Alice',
	age: '22',
	isEnrolled: true,
}

console.log(student)

// ------------------------------------------------------------------

// stack & heap memory in JS
// primitive data types are stored in the stack
// non-primitive data types are stored in heap

/* 
    tokenizing - checks the syntax and stuffs of js are correct or not and makes TOKENS
    parsing - parse the tokens and makes AST (abstract syntax tree)
    interpreting - code generation ( machine code )


*/
