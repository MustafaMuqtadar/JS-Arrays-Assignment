//  STUDENT ARRAY ASSIGNMENT

let students = ["Ali", "Ahmed", "Sara", "Ayesha"];

console.log("Current Students:");
console.log(students);

let choice = prompt(
"Choose an option:\n" +
"1 = Display Students\n" +
"2 = Search Student\n" +
"3 = Add Student\n" +
"4 = Remove Student\n" +
"5 = Count Students\n" +
"6 = Display Uppercase Names"
);


// 1. Display Students

if (choice == 1) {

    console.log("Student List:");

    for (let i = 0; i < students.length; i++) {
        console.log(students[i]);
    }

}


// 2. Search Student

else if (choice == 2) {

    let name = prompt("Enter student name:");

    if (students.includes(name)) {
        console.log(name + " Found");
    }
    else {
        console.log(name + " Not Found");
    }

}


// 3. Add Student

else if (choice == 3) {

    let newStudent = prompt("Enter new student name:");

    students.push(newStudent);

    console.log("Student Added Successfully");
    console.log(students);

}

// 4. Remove Student

else if (choice == 4) {

    let removeName = prompt("Enter student name to remove:");

    let index = students.indexOf(removeName);

    if (index != -1) {

        students.splice(index, 1);

        console.log(removeName + " Removed");
        console.log(students);

    }
    else {

        console.log("Student Not Found");

    }

}


// 5. Count Students

else if (choice == 5) {

    console.log("Total Students = " + students.length);

}


// 6. Display Names in Uppercase

else if (choice == 6) {

    console.log("Students in Uppercase:");

    for (let i = 0; i < students.length; i++) {

        console.log(students[i].toUpperCase());

    }

}


// Invalid Choice

else {

    console.log("Invalid Choice");

}