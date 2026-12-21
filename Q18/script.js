const student =[
    {name: "Riya", marks: 82},
    {name: "Karan", marks: 45},
    {name: "meera", marks: 67}
];
const result = document.getElementById("result");

//(b) grade function
function getGrade(marks) {
    if (marks >= 80) {
        return "A";
    } else if (marks >= 50) {
        return "B";
    } else {
        return "Fail";
    }
}
student.forEach(function(s){
    result.innerHTML += `<p>${s.name} has scored ${s.marks} marks and grade is ${getGrade(s.marks)}</p>`;
});

const total = student.reduce((acc, curr) => acc + curr.marks, 0);
const average = total / student.length;
const failedStudents = student.filter(s => s.marks < 50).length;

result.innerHTML += `<p>Class Average: ${average.toFixed(2)}</p>`;
result.innerHTML += `<p>Failed Students: ${failedStudents}</p>`;

