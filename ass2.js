function calculateAverage(grades) {
  let total = 0;

  for (let grade of grades) {
    total += grade;
  }

  return (total / grades.length).toFixed(2);
}

const student = {
  id: 2,
  name: "Ola",
  scores: [20, 30, 40],
  average: calculateAverage([20, 30, 40])
};




console.log(calculateAverage([20, 40, 30]))
; // Output: 30.00
