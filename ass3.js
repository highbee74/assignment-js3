function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}

const studentsWithAverage = [
  {
    id: 1,
    name: "Alice Johnson",
    average: 85.67
  },
  {
    id: 2,
    name: "Ola Ade",
    average: 82.67
  }
];

const passing = getPassingStudents(studentsWithAverage);
console.log(passing);


