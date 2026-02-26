// find the name of the students by school

const students = [
    { id:1, name:"Muthu"},
    { id:2, name:"Pranesh"},
    { id:3, name:"Siva"},
    { id:4, name:"Vicky"},
    { id:5, name:"Sudhan"},
]

schoolAstudents = [1,3,5]

/* function printnames(IDs){
    for (let studentIdIterator = 0; studentIdIterator < IDs.length; studentIdIterator++) {
        const studentId = IDs[studentIdIterator];

        for (let StudentObjectIterator = 0; StudentObjectIterator < students.length; StudentObjectIterator++) {
            const studentDetails = students[StudentObjectIterator];

            if (studentId===studentDetails.id) {
                console.log(studentDetails.name)
                
            }
            
        }
        
    }

}
*/


//printnames(schoolAstudents)
const studentNames = getNames(schoolAstudents);
console.log(studentNames)
/*function printnames(IDs) {
    students
        .filter(student => IDs.includes(student.id))
        .forEach(student => console.log(student.name));
}
*/
function getNames(IDs) {
    return students
        .filter(student => IDs.includes(student.id))
        .map(student => student.name);
}


