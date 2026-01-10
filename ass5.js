function findStudentById(students, id) {
  const student = students.find(student => student.id === id);
  return student || null;
}
const students = [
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
const student = findStudentById(students, 2);
console.log(student);