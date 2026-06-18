// // this is acomment
// /**this is also a comment */

// // re-assignment,redeclaration,
// //scope, must be initialized

// //let, const and var (declaring viriables in  Js)

// var Student = "Rachael";
// Student = "Waitherero";

// //printing value of the Student on the console.
// console.log('var:', Student);

// let course = "HTML";
// course = "Javascript"; // re-assigned (yes)
// console.log('let:', course);

// // permanent
// const university = "Strathmore University";
// //university = "USIU";  // re-assigned ? (no)
// console.log('const:', university);

// // Re-declaration
// var Student = "Fantasy";
// console.log('var:', Student);

// // let course = "rust programming";
// console.log('let:', course);

// //const university = "UON";
// console.log('const:', university);

// //block- in between curly braces
// if(true) {
//     var age = 20;
//     let grade = "A";
//     const subject = "chemistry";

//     console.log('----inside the block-----')
//     console.log('var', age);
//     console.log('let', grade);
//     console.log('const', subject);

// }

//     console.log('----Outside the block.......')
//     console.log('var', age);
//     //console.log('let', grade);
//     //console.log('const', subject);


//     //functions
//     //no types (loosely typed)
 
//     function calculateArea(width, height){
//         let area = 0;
//         //someone has provided a width and height
//         if(width == null && height == null){
//             console.error('You must provide a width and height!');
//        // return;
//     } else if (width == null ){
//         console.error('You must provide a width!');
//         //return;
//     } else if (height == null ){
//         console.error('You must provide a height!');
//         //return;
// }else {
//         area = width * height;
        
//         //printing and returning are NOT the same
//        //console.log('Function calculateArea');
//     }
// return area;}
  


// //2.function expression
// const calculateAreaOfCircle = function(radius){
//     return Math.PI * radius * radius;
// }
// console.log('The circle with radius 7.6 has an area of',
//      calculateAreaOfCircle(7.6)
// );

// //3.Arrow funstions
// const calculateAreaOfTriangle =(base,height) => {
// return 0,5 * base *height;

// console.log('The triangle has an area of', calculateAreaOfTriangle(7,15)
// );
// }

//     //call it
//     let area1 = calculateArea();
//     console.log ("The area is", area1);

//    let area2 = calculateArea(8);
//     console.log ("The area is", area2);

//    let area3 = calculateArea(8,3);
//     console.log ("The area is", area3);


//objects
let students = {
    name: "Shan",
    "adm_no": 1,
    course: "BBIT",
    Group: "B",
    gender: "Female",
    fees_paid: true,
    unit: "web dev",
    attendance: 20,
    updateattendance: function () {
        this.attendance += 1;
    },
    clubs: [
        'Ballet club',
        'Red cross club',
        'Chess club'
    ]
}
//access
console.log("student name: ", students.name);
console.log("student admission number: ", students.adm_no);
console.log("student course: ", students.course);
console.log("student group: ", students.Group);
console.log("student gender: ", students.gender);
console.log("student fees paid: ", students.fees_paid);
console.log("student unit: ", students.unit);
console.log("student attendance: ", students.attendance);
console.log("student clubs: ", students.clubs);

// functiion call
students.updateattendance();
console.log("student attendance after update: ", students.attendance);



// loop
let students_keys = Object.keys(students);

// keys of an object ,values of an object
let students_values = Object.values(students);

let students_entries = Object.entries(students);



console.log("students keys: ", students_keys);
console.log("students values: ", students_values);
console.log("students entries: ", students_entries);

students_keys.forEach(function (key, value, entries) {
    // console.log(key);
    console.log(students[key]);
    //console.log(entries);

});
/*
students_values.forEach(function(value){
    console.log(value);
});
 
students_entries.forEach(function(entry){

    console.log(entry[0],entry[1]);
});
*/
//dom
console.log("document1: ", document);
console.log("document2: ", typeof (document));

//accessing elements
let headings = document.getElementById("mainHeading");
let form_row = document.getElementsByClassName("form_row");
//modern
let interactive_Lab_section = document.querySelector("#interactive-lab");
let form_row_v2 = document.querySelectorAll(".form_row");
let interactive_lab_paragraphs = document.querySelectorAll("#interactive-lab p");
//query selector all returns all the elements that match the selector in a node list
let sections = document.querySelectorAll("section");

console.log("==== DOM ACCESS  THING FROM THE PAGE====");

console.log("headings: ", headings);
console.log("form_row: ", form_row);
console.log("interactive_Lab_section: ", interactive_Lab_section);
console.log("form_row_v2: ", form_row_v2);
console.log("interactive_lab_paragraphs: ", interactive_lab_paragraphs);
console.log("sections: ", sections);





