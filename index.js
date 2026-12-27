
let studentData = [
    {name: "Amit", score: 85},
    {name: "Rahul", score: 92},
    {name: "Priya", score: 78},
    {name: "Neha", score: 90},
    {name: "Karan", score: 88}
];
let table = document.querySelector("#studentTable");
let searchBox = document.querySelector("#search");
function displayData(list)
{
    table.innerHTML = "";
    let heading = document.createElement("tr");
    let col1 = document.createElement("th");
    col1.textContent = "Name";
    let col2 = document.createElement("th");
    col2.textContent = "Score";

    heading.appendChild(col1);
    heading.appendChild(col2);
    table.appendChild(heading);
    for(let i = 0; i < list.length; i++)
    {
        let newRow = document.createElement("tr");
        let name = document.createElement("td");
        let marks = document.createElement("td");
        name.textContent = list[i].name;
        marks.textContent = list[i].score;
        newRow.appendChild(name);
        newRow.appendChild(marks);
        table.appendChild(newRow);
    }
}
searchBox.addEventListener("input", function(){
    let text = searchBox.value.toLowerCase();
    let result = studentData.filter(function(s)
    {
        return s.name.toLowerCase().includes(text);
    });
    displayData(result);
});
displayData(studentData);
