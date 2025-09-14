// --- TYPE CONVERSION ---
// Ensure input is a number
function toNumber(value) {
  return Number(value); // converts string -> number
}

// --- FUNCTION BASICS ---
function calculateAverage(grades) {
  let total = 0;
  for (let grade of grades) {  // --- FOR LOOP ---
    total += grade;
  }
  return total / grades.length;
}

// --- FUNCTION EXPRESSION ---
const hasPassed = function (average) {
  return average >= 50; // --- LOGICAL OPERATOR ---
};

// --- ARRAY & METHODS ---
let students = [
  { name: "Melba", grades: [78, 85, 90] },
  { name: "Ruvimbo", grades: [40, 55, 60] },
  { name: "Charity", grades: [30, 25, 40] }
];

// Add a new student dynamically
students.push({ name: "David", grades: [65, 70, 80] });

// --- WHILE LOOP ---
let i = 0;
while (i < students.length) {
  let student = students[i];
  let avg = calculateAverage(student.grades);

  console.log(`Student: ${student.name}`);
  console.log(`Grades: ${student.grades.join(", ")}`);
  console.log(`Average: ${avg}`);
  console.log(`Result: ${hasPassed(avg) ? "PASS ✅" : "FAIL ❌"}`);
  console.log("---------------------------");

  i++;
}

// --- OBJECT KEYS, VALUES, ENTRIES ---
let exampleStudent = students[0];
console.log("Keys:", Object.keys(exampleStudent));
console.log("Values:", Object.values(exampleStudent));
console.log("Entries:", Object.entries(exampleStudent));
