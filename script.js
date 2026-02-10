// Given array
let employees = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" }
];

// Part 1: Print Developers using map
function PrintDeveloperbyMap() {
  employees.map((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

// Part 2: Print Developers using forEach
function PrintDeveloperbyForEach() {
  employees.forEach((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

// Part 3: Add new employee data
function addData() {
  const newEmployee = {
    id: 4,
    name: "susan",
    age: "20",
    profession: "intern"
  };

  employees.push(newEmployee);
  console.log(employees);
}

// Part 4: Remove admin from array
function removeAdmin() {
  employees = employees.filter(
    (employee) => employee.profession !== "admin"
  );
  console.log(employees);
}

// Part 5: Concatenate arrays
function concatenateArray() {
  const newEmployees = [
    { id: 5, name: "alex", age: "23", profession: "developer" },
    { id: 6, name: "emma", age: "22", profession: "designer" },
    { id: 7, name: "mike", age: "25", profession: "manager" }
  ];

  const combinedArray = employees.concat(newEmployees);
  console.log(combinedArray);
}
