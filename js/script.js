// this is acomment
/**this is also a comment */

// re-assignment,redeclaration,
//scope, must be initialized

//let, const and var (declaring viriables in  Js)

var Student = "Rachael";
Student = "Waitherero";

//printing value of the Student on the console.
console.log('var:', Student);

let course = "HTML";
course = "Javascript"; // re-assigned (yes)
console.log('let:', course);

// permanent
const university = "Strathmore University";
//university = "USIU";  // re-assigned ? (no)
console.log('const:', university);

// Re-declaration
var Student = "Fantasy";
console.log('var:', Student);

// let course = "rust programming";
console.log('let:', course);

//const university = "UON";
console.log('const:', university);

//block- in between curly braces
if(true) {
    var age = 20;
    let grade = "A";
    const subject = "chemistry";

    console.log('----inside the block-----')
    console.log('var', age);
    console.log('let', grade);
    console.log('const', subject);

}

    console.log('----Outside the block.......')
   //  console.log('var', age);
    console.log('let', grade);
    console.log('const', subject);