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

function calculateClassAverage(students) {
  const totalAverage = students.reduce((sum, student) => {
    return sum + student.average;
  }, 0);

  const classAverage = totalAverage / students.length;
  return Number(classAverage.toFixed(2));
}

const classAvg = calculateClassAverage(studentsWithAverage);
console.log(classAvg);


