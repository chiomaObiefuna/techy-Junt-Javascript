// Assignment 1

const students = [
  {id: 1, name: 'Alice Johnson', age: 20, grades:[85, 92, 78]},
  {id: 2, name: 'John Kennedy',  age: 25, grades: [45, 72, 88]},
  {id: 2, name: 'Micheal Adams',  age: 21, grades: [55, 87, 50]},
  {id: 2, name: 'Caleb Willams',  age: 19, grades: [75, 92, 68]},
  {id: 2, name: 'Micheal Obi',  age: 27, grades: [95, 72, 98]},
];

//Assignment 2

//Function to calculate average grade
function calculateAverage(grades) {
  const sum = grades.reduce((acc, grade) => acc +  acc + grade, 0);
  const average = sum / grades.length;
  return Number(average.toFixed(2)); //rounded to 2 decimal places
}
//Add average to each student using map()
const studentsWithAverage = students.map(student => {
  return{
      ...student, 
        average: calculateAverage(student.grades) // i dont know why my average is not working
  }
});
console.log(studentsWithAverage);

//Assignment 3

function getPassingStudents(students) {
  return students.filter(student => student.average >= 60); // using filter()

}
const passing = getPassingStudents(studentsWithAverage);
console.log(passing);

//Assignment 4
function calculateClassAverage(students) {
  const total = students.reduce((acc, student) => {return acc + student.average;}, 0);
  const classAverage = totalAverage / student.length;
  return Number(classAverage.toFixed(2));

  const classAvg =calculateClassAverage(studentsWithAverage);
  console.log(classAvg); 
}
