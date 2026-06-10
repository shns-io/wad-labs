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
    console.log('var', age);
    //console.log('let', grade);
    //console.log('const', subject);


    //functions
    //no types (loosely typed)
 
    function calculateArea(width, height){
        let area = 0;
        //someone has provided a width and height
        if(width == null && height == null){
            console.error('You must provide a width and height!');
       // return;
    } else if (width == null ){
        console.error('You must provide a width!');
        //return;
    } else if (height == null ){
        console.error('You must provide a height!');
        //return;
}else {
        area = width * height;
        
        //printing and returning are NOT the same
       //console.log('Function calculateArea');
    }
return area;}
  


//2.function expression
const calculateAreaOfCircle = function(radius){
    return Math.PI * radius * radius;
}
console.log('The circle with radius 7.6 has an area of',
     calculateAreaOfCircle(7.6)
);

//3.Arrow funstions
const calculateAreaOfTriangle =(base,height) => {
return 0,5 * base *height;

console.log('The triangle has an area of', calculateAreaOfTriangle(7,15)
);
}

    //call it
    let area1 = calculateArea();
    console.log ("The area is", area1);

   let area2 = calculateArea(8);
    console.log ("The area is", area2);

   let area3 = calculateArea(8,3);
    console.log ("The area is", area3);

